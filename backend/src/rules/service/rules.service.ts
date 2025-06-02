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
import { InjectPinoLogger, Logger } from 'nestjs-pino';
import { RulesCacheService } from './rulecache.service';

interface RuleResult {
  rule: string;
  score: number | null;
}

@Injectable()
export class RulesService {
  private engine: Engine;
  private blockerEngine: Engine;
  private rules: Rule[];
  private blockerRules: Rule[];
  private rulesMap: Map<number, number> = new Map();
  private blockerRulesMap: Map<number, number> = new Map();
  private cacheUpdatedTime: Date = new Date();
  private updatedTime: Date = new Date();

  constructor(
    private readonly configService: ConfigService,
    @Inject('RulesRepositoryInterface')
    private readonly rulesRepository: RulesRepositoryInterface,
    private readonly caseService: CasesService,
    private readonly ruleCacheService: RulesCacheService,
    @InjectPinoLogger(RulesService.name) private readonly logger: Logger,
  ) {}

  async runRuleEngine(facts: AggregateDto) {
    try {
      this.updatedTime = await this.rulesRepository.getUpdatedTime();
      let rulesResult: RuleResult[] = [];
      let blockerRuleHit = false;
      const flattenedFacts = flatten<typeof facts, Record<string, any>>(facts);
      // this.logger.debug('flattenedFacts', flattenedFacts);

      const triggeredRuleMap = new Map<string, number | undefined>();
      try {
        this.logger.debug('Starting blocker engine execution');
        await this.getBlockerEngine();

        if (this.blockerEngine) {
          this.logger.debug('Blocker engine initialized');
          var { events: blockerEvents } = await this.blockerEngine.run(flattenedFacts);

          for (const event of blockerEvents) {
            const key = event.type;
            const score = event.params?.score;
            if (!triggeredRuleMap.has(key)) {
              triggeredRuleMap.set(key, score);
            }
            if (score == 100) {
              blockerRuleHit = true;
              break;
            }
          }

          for (const [blockerRuleId, weightage] of this.blockerRulesMap) {
            const score = triggeredRuleMap.get(`${blockerRuleId}`);
            if (blockerRuleHit && score == 100) {
              rulesResult = [{ rule: `${blockerRuleId}`, score: score! }];
              break;
            } else {
              rulesResult.push({ rule: `${blockerRuleId}`, score: score ? score : null });
            }
          }
        } else {
          throw new Error('Blocker engine is not initialized');
        }
      } catch (error) {
        this.logger.error(error, 'Error running blocker engine:');
        throw new Error('Blocker engine failed');
      }

      if (!blockerRuleHit) {
        try {
          this.logger.debug('Starting non-blocker engine execution');
          await this.getEngine();

          var { events } = await this.engine.run(flattenedFacts);

          for (const event of events) {
            const key = event.type;
            const score = event.params?.score;

            if (!triggeredRuleMap.has(key)) {
              triggeredRuleMap.set(key, score);
            }
          }

          for (const [ruleId, weightage] of this.rulesMap) {
            const score = triggeredRuleMap.get(`${ruleId}`);
            const weightedScore = score != undefined ? (score * weightage!) / 100 : null;

            rulesResult.push({
              rule: `${ruleId}`,
              score: weightedScore,
            });
          }
        } catch (error) {
          this.logger.error('Error running non-blocker engine:', error);
          throw new Error('Rule engine execution failed');
        }
      }

      let totalScore: number, overallPercentage: number;

      if (!blockerRuleHit) {
        totalScore = rulesResult.reduce((sum, curr) => {
          const score = typeof curr.score === 'number' ? curr.score : 0;
          return sum + score;
        }, 0);

        // overallPercentage = (totalScore / (rulesResult.length * 100)) * 100;
        overallPercentage = (totalScore / (triggeredRuleMap.size * 100)) * 100;
      } else {
        (totalScore = 100), (overallPercentage = 100);
      }

      let ruleEngineResult = {
        rulesResult,
        totalScore,
        overallPercentage,
        uniqueId: facts.onboardingUser.uniqueId,
        aggregateData: facts,
      };

      this.logger.debug(ruleEngineResult.rulesResult, 'Rule Engine Result:');
      this.logger.debug(ruleEngineResult.totalScore, 'totalScore:');
      this.logger.debug(ruleEngineResult.overallPercentage, 'overallPercentage:');

      await this.caseService.createCase(ruleEngineResult);
    } catch (error) {
      this.logger.error('Rule Engine failed:', error);
      throw error;
    }
  }

  isCacheUpdated(): boolean {
    return this.updatedTime > this.cacheUpdatedTime;
  }

  async getEngine(): Promise<void> {
    try {
      if (!this.engine || this.isCacheUpdated()) {
        this.logger.debug('Building engine');
        await this.buildEngine();
      }
    } catch (error) {
      this.logger.error('Failed to get or build engine:', error);
      throw error;
    }
  }

  private async getBlockerEngine(): Promise<void> {
    try {
      if (!this.blockerEngine || this.isCacheUpdated()) {
        this.logger.debug('Building blocker engine');
        await this.buildBlockerEngine();
      }
    } catch (error) {
      this.logger.error('Failed to get or build blocker engine:', error);
      throw error;
    }
  }

  async buildEngine(): Promise<void> {
    try {
      await this.getAllRulesExceptBlocker();
      this.engine = new Engine();
      for (const rule of this.rules) {
        this.engine.addRule(rule);
      }
      this.logger.debug('Engine built with rules');
    } catch (error) {
      this.logger.error('Error building engine:', error);
      throw error;
    }
  }

  async buildBlockerEngine(): Promise<void> {
    try {
      await this.getBlockerRules();
      this.blockerEngine = new Engine();
      for (const blockerRule of this.blockerRules) {
        this.blockerEngine.addRule(blockerRule);
      }
      this.logger.debug('Blocker engine built with rules');
    } catch (error) {
      this.logger.error(error, 'Error building blocker engine:');
      throw error;
    }
  }

  async getAllRulesExceptBlocker(): Promise<void> {
    try {
      const cacheData = await this.ruleCacheService.getAllRules('1');

      const allEntities: RuleEntity[] = cacheData.rules || [];

      // const rules = allEntities.filter(entity => !entity.blocker);
      const rules = allEntities.filter(entity => !entity.blocker && entity.weightage !== 0);

      this.rulesMap = new Map(rules.map(entity => [entity.id, entity.weightage ?? 0]));

      const allRulesJson = rules.map(rule => rule.rulesJson).flat();

      this.rules = allRulesJson as Rule[];
    } catch (error) {
      this.logger.error('Failed to load non-blocker rules from DB', error);
      throw error;
    }
  }

  async getBlockerRules(): Promise<void> {
    try {
      let rulesData = await this.ruleCacheService.getAllRules('1');

      this.cacheUpdatedTime = new Date(rulesData.updatedAt);

      const blockerRules = rulesData.rules.filter(rule => rule.blocker === true);

      this.blockerRulesMap = new Map(
        blockerRules.map(entity => [entity.id, entity.weightage ?? 0]),
      );

      const allBlockerRulesJson = blockerRules.map(rule => rule.rulesJson).flat();

      this.blockerRules = allBlockerRulesJson as Rule[];
    } catch (error) {
      this.logger.error(error, 'Failed to get BlockerRules');
      throw error;
    }
  }

  // cache not done
  async getRuleById(ruleId: number): Promise<RuleEntity | null> {
    try {
      const ruleDetails = await this.rulesRepository.getRuleById(ruleId);
      return ruleDetails;
    } catch (error) {
      this.logger.error(error, 'Failed to get rule by id');
      throw error;
    }
  }

  async updateRules(updateDtos: UpdateRuleDto[]): Promise<void> {
    try {
      // Loop through each rule and update it
      for (const updateDto of updateDtos) {
        await this.rulesRepository.updateRule(updateDto);
      }
      // const struct = updateDtos.map(ruledata => ({
      //   id: ruledata.id,
      //   name: ruledata.name ?? null,
      //   description: ruledata.description ?? null,
      //   category: ruledata.category ?? null,
      //   weightage: ruledata.weightage ?? null,
      //   isCustom: ruledata.isCustom ?? null,
      //   blocker: ruledata.blocker ?? null,
      //   rulesJson: ruledata.rulesJson ?? null,
      // }));
      // const cacheData = {
      //   rules: struct,
      //   updatedAt: new Date().toISOString(), // ISO timestamp
      // };
      // await this.ruleCacheService.setAllRules('1', cacheData);
      // // setupdatetime
      // await this.rulesRepository.setUpdatedTime();
      // getallrules from db
      const rules = (await this.rulesRepository.getAllRulesDetails()) || [];

      const cacheData = {
        rules: rules,
        updatedAt: new Date().toISOString(), // ISO timestamp
      };
      await this.ruleCacheService.setAllRules('1', cacheData);
      await this.rulesRepository.setUpdatedTime();

      // setCache

      // this.ruleCacheService.setAllRules('1', updateDtos);
      // await this.rulesCacheRepository.setAllRules(tenantId, cacheData);
    } catch (error) {
      this.logger.error('Error in service while updating rules', error);
      throw error;
    }
  }

  async getAllRulesDetails(): Promise<RuleEntity[] | null> {
    try {
      // let rules = await this.rulesRepository.getAllRulesDetails();
      const allEntities: { rules: RuleEntity[]; updatedAt: string } =
        await this.ruleCacheService.getAllRules('1');
      return allEntities.rules;
    } catch (error) {
      return null;
    }
  }

  async addRule(addRuleDto: addRuleDto): Promise<void | null> {
    try {
      // Step 1: Parse the ruleJson (may be single or double stringified)
      let json: any = JSON.parse(addRuleDto.ruleJson);
      if (typeof json === 'string') {
        json = JSON.parse(json);
      }

      // Step 2: Validate and extract event.type
      if (!Array.isArray(json) || !json[0]?.event?.type) {
        throw new Error('Invalid ruleJson structure');
      }

      // Step 3: Convert rule ID to string and update all event.type values
      let id = String(json[0].event.type);

      // Step 4: Create the entity with updated ruleJson
      const entity: AddRuleEntity = {
        id: Number(id), // Only use this if your DB expects you to supply the ID
        name: addRuleDto.name,
        description: addRuleDto.description,
        category: addRuleDto.category,
        rulesJson: json,
      };

      // Step 5: Save to repository
      await this.rulesRepository.addRule(entity);
      // getallrules from db
      const rules = (await this.rulesRepository.getAllRulesDetails()) || [];

      const cacheData = {
        rules: rules,
        updatedAt: new Date().toISOString(), // ISO timestamp
      };
      await this.ruleCacheService.setAllRules('1', cacheData);
      await this.rulesRepository.setUpdatedTime();
    } catch (error) {
      console.log(error);
      return null;
    }
  }

  async deleteRule(id: string): Promise<void | null> {
    try {
      await this.rulesRepository.deleteRule(id);
      const rules = (await this.rulesRepository.getAllRulesDetails()) || [];

      const cacheData = {
        rules: rules,
        updatedAt: new Date().toISOString(), // ISO timestamp
      };
      await this.ruleCacheService.setAllRules('1', cacheData);

      // setupdatetime
      await this.rulesRepository.setUpdatedTime();
    } catch (error) {
      return null;
    }
  }
}

// async getRules() {
//   try {
//     let rulesData = await this.ruleCacheService.getAllRules();

//     let rulesJson = rulesData.rules.map(ele => ele.rulesJson).flat() as Rule[];

//     this.rules = rulesJson;

//     return rulesJson;
//   } catch (error) {
//     .error('Failed to get Rules', error);
//     throw error;
//   }
// }
