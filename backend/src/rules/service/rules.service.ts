import { ConfigService } from '@nestjs/config';
import { Inject, Injectable } from '@nestjs/common';
import { RulesRepositoryInterface } from '../domain/interfaces/rules.repository.interface';
import { UpdateRuleDto } from '../dto/updaterule.dto';
import { AddRuleEntity, RuleEntity } from '../domain/entities/rules.entity';
import { Engine, Rule } from 'json-rules-engine';
import { AggregateDto } from 'src/aggregator/dto/aggregate.dto';
import { flatten } from 'flat';
import { CasesService } from 'src/cases/service/cases.service';
import { addRuleDto } from '../dto/addrule.dto';
import { RulesCacheService } from '../../rulecache/service/rulecache.service';
import { Logger } from 'nestjs-pino';

interface RuleResult {
  rule: string;
  score: number;
}

@Injectable()
export class RulesService {
  private engine: any;
  private blockerEngine: any;
  private rules: Rule[];
  private blockerRules: Rule[];
  private ruleWeightageMap: Map<number, number> = new Map();
  private cacheUpdatedTime: Date = new Date();
  private updatedTime: Date = new Date();

  constructor(
    private readonly configService: ConfigService,
    @Inject('RulesRepositoryInterface')
    private readonly rulesRepository: RulesRepositoryInterface,
    private readonly caseService: CasesService,
    private readonly ruleCacheService: RulesCacheService,
    private readonly logger: Logger,
  ) {}

  async runRuleEngine(facts: AggregateDto) {
    try {
      this.updatedTime = await this.rulesRepository.getUpdatedTime();
      let rulesResult: RuleResult[] = [];
      let blockerRuleHit = false;
      const flattenedFacts = flatten(facts);
      // this.logger.log('flattenedFacts', flattenedFacts);

      try {
        this.logger.log('Starting blocker engine execution');
        await this.getBlockerEngine();

        if (this.blockerEngine) {
          var { events: blockerEvents } = await this.blockerEngine.run(flattenedFacts);

          for (const event of blockerEvents) {
            const score = event.params.score;
            if (score === 100) {
              blockerRuleHit = true;
              rulesResult = [{ rule: event.type, score }];
              break;
            } else {
              rulesResult.push({ rule: event.type, score });
            }
          }
        }
      } catch (error) {
        this.logger.error('Error running blocker engine:', error);
        throw new Error('Blocker engine failed');
      }

      if (!blockerRuleHit) {
        try {
          this.logger.log('Starting non-blocker engine execution');
          await this.getEngine();

          var { events } = await this.engine.run(flattenedFacts);

          for (const event of events) {
            const weightage = this.ruleWeightageMap.get(Number(event.type));
            const weightedScore = (event.params.score * weightage!) / 100;

            rulesResult.push({
              rule: event.type,
              score: weightedScore,
            });
          }
        } catch (error) {
          this.logger.error('Error running non-blocker engine:', error);
          throw new Error('Rule engine execution failed');
        }
      }

      const totalScore = rulesResult.reduce((sum, curr) => sum + curr.score, 0);
      const overallPercentage = (totalScore / (rulesResult.length * 100)) * 100;

      let ruleEngineResult = {
        rulesResult,
        totalScore,
        overallPercentage,
        uniqueId: facts.onboardingUser.uniqueId,
        aggregateData: facts,
      };

      await this.caseService.createCase(ruleEngineResult);
    } catch (error) {
      this.logger.error('Rule Engine failed:', error);
      throw error;
    }
  }

  isCacheUpdated(): boolean {
    return this.updatedTime > this.cacheUpdatedTime;
  }

  async getEngine(): Promise<Engine> {
    try {
      if (!this.engine || this.isCacheUpdated()) {
        this.logger.log('Building engine');
        this.engine = await this.buildEngine();
      }
      return this.engine;
    } catch (error) {
      this.logger.error('Failed to get or build engine:', error);
      throw error;
    }
  }

  async getBlockerEngine(): Promise<Engine> {
    try {
      if (!this.blockerEngine || this.isCacheUpdated()) {
        this.logger.log('Building blocker engine');
        this.blockerEngine = await this.buildBlockerEngine();
      }
      return this.blockerEngine;
    } catch (error) {
      this.logger.error('Failed to get or build blocker engine:', error);
      throw error;
    }
  }

  async buildEngine(): Promise<Engine> {
    try {
      await this.getAllRulesExceptBlocker();
      this.engine = new Engine();
      for (const rule of this.rules) {
        this.engine.addRule(rule);
      }
      this.logger.log('Engine built with rules');
      return this.engine;
    } catch (error) {
      this.logger.error('Error building engine:', error);
      throw error;
    }
  }

  async buildBlockerEngine(): Promise<Engine> {
    try {
      await this.getBlockerRules();
      this.blockerEngine = new Engine();
      for (const blockerRule of this.blockerRules) {
        this.blockerEngine.addRule(blockerRule);
      }
      this.logger.log('Blocker engine built with rules');
      return this.blockerEngine;
    } catch (error) {
      this.logger.error('Error building blocker engine:', error);
      throw error;
    }
  }

  async getRules() {
    try {
      let rulesData = await this.ruleCacheService.getAllRules();

      let rulesJson = rulesData.rules.map(ele => ele.rulesJson).flat() as Rule[];

      this.rules = rulesJson;

      return rulesJson;
    } catch (error) {
      console.error('Failed to get Rules', error);
      throw error;
    }
  }

  async getAllRulesExceptBlocker(): Promise<Rule[]> {
    try {
      const cacheData: any = await this.ruleCacheService.getAllRules();
      const allEntities: RuleEntity[] = cacheData.rules || [];

      this.ruleWeightageMap = new Map(
        allEntities.map(entity => [entity.id, entity.weightage ?? 0]),
      );

      const normalEntities = allEntities.filter(entity => !entity.blocker);

      const parsedRules: Rule[] = normalEntities.flatMap(entity => {
        try {
          const jsonString = entity.rulesJson;

          // Parse the JSON
          const rawDefs = jsonString as Array<{
            conditions: any;
            event: any;
          }>;

          return rawDefs.map(def => {
            if (!def.event.type) {
              def.event.type = entity.id.toString();
            }
            return new Rule({
              conditions: def.conditions,
              event: def.event,
            });
          });
        } catch (err) {
          console.error(`Error parsing rulesJson for rule ${entity.id}`, err);
          return [];
        }
      });

      this.rules = parsedRules;
      return this.rules;
    } catch (error) {
      console.error('Failed to load non-blocker rules from DB', error);
      throw error;
    }
  }

  async getBlockerRules(): Promise<Rule[]> {
    try {
      let rulesData = await this.ruleCacheService.getAllRules();

      this.cacheUpdatedTime = new Date(rulesData.updatedAt);

      const blockerRules = rulesData.rules.filter(rule => rule.blocker === true);

      const allBlockerRulesJson = blockerRules.map(rule => rule.rulesJson).flat();

      this.blockerRules = allBlockerRulesJson as Rule[];
      return this.blockerRules;
    } catch (error) {
      console.error('Failed to get BlockerRules', error);
      throw error;
    }
  }

  // cache not done
  async getRuleById(ruleId: number): Promise<RuleEntity | null> {
    try {
      const ruleDetails = await this.rulesRepository.getRuleById(ruleId);
      return ruleDetails;
    } catch (error) {
      console.error('Error in service while fetching rule details', error);
      throw error;
    }
  }

  async updateRules(updateDtos: UpdateRuleDto[]): Promise<void> {
    try {
      // Loop through each rule and update it
      console.log('updateRules');
      for (const updateDto of updateDtos) {
        await this.rulesRepository.updateRule(updateDto);
      }
      console.log('updateRules done');

      // setupdatetime
      await this.rulesRepository.setUpdatedTime();
    } catch (error) {
      console.error('Error in service while updating rules', error);
      throw error;
    }
  }

  async getAllRulesDetails(): Promise<RuleEntity[] | null> {
    try {
      // let rules = await this.rulesRepository.getAllRulesDetails();
      const allEntities: { rules: RuleEntity[]; updatedAt: string } =
        await this.ruleCacheService.getAllRules();
      return allEntities.rules;
    } catch (error) {
      return null;
    }
  }

  async addRule(addRuleDto: addRuleDto): Promise<void | null> {
    try {
      const entity: AddRuleEntity = {
        name: addRuleDto.name,
        description: addRuleDto.description,
        category: addRuleDto.category,
        rulesJson: addRuleDto.ruleJson,
      };
      await this.rulesRepository.addRule(entity);
      // setupdatetime
      await this.rulesRepository.setUpdatedTime();
    } catch (error) {
      return null;
    }
  }

  async deleteRule(id: string): Promise<void | null> {
    try {
      await this.rulesRepository.deleteRule(id);
      // setupdatetime
      await this.rulesRepository.setUpdatedTime();
    } catch (error) {
      return null;
    }
  }
}
