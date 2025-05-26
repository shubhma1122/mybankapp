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
  private lastChecked: Date = new Date();
  private cacheUpdatedTime: Date = new Date();
  private updatedTime: Date = new Date();

  constructor(
    private readonly configService: ConfigService,
    @Inject('RulesRepositoryInterface')
    private readonly rulesRepository: RulesRepositoryInterface,
    private readonly caseService: CasesService,
    private readonly ruleCacheService: RulesCacheService,
  ) {}

  async runRuleEngine(facts: AggregateDto) {
    let rulesResult: RuleResult[] = [];
    let blockerRuleHit = false;
    const flattenedFacts = flatten(facts);
    // console.log('flattenedFacts', flattenedFacts);

    await this.getBlockerEngine();

    if (this.blockerEngine) {
      var { events } = await this.blockerEngine.run(flattenedFacts);
      const blockerEvents = events;

      for (const event of blockerEvents) {
        if (event.params.score === 100) {
          rulesResult = [
            {
              rule: event.type,
              score: event.params.score,
            },
          ];
          blockerRuleHit = true;
          break;
        } else {
          rulesResult.push({
            rule: event.type,
            score: event.params.score,
          });
        }
      }
    }

    //handle error for blocker engine  build step

    return;

    if (!blockerRuleHit) {
      // this.getRules();
      await this.getAllRulesExceptBlocker();
      this.getEngine();

      var { events } = await this.engine.run(flattenedFacts);

      for (const event of events) {
        const weightage = this.ruleWeightageMap.get(Number(event.type));

        // make ruleWeightageMap
        rulesResult.push({
          rule: event.type,
          score: (event.params.score * weightage!) / 100,
        });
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
    this.caseService.createCase(ruleEngineResult);
  }

  isCacheUpdated(): boolean {
    const minutes = this.configService.get<number>('RULE_ENGINE_CHECK_INTERVAL');
    console.log('minutes', minutes);
    const interval = (minutes ?? 10) * 60 * 1000;
    const currentTime = new Date();

    if (currentTime.getTime() > this.lastChecked.getTime() + interval) {
      return this.updatedTime > this.cacheUpdatedTime;
    }

    return false;
  }

  getEngine(): Engine {
    if (!this.engine) {
      this.engine = this.buildEngine(this.rules);
    }
    return this.engine;
  }

  async getBlockerEngine(): Promise<Engine> {
    console.log('this.blockerEngine--------------->', this.blockerEngine);
    if (!this.blockerEngine || this.isCacheUpdated()) {
      console.log('building BL engine');
      this.blockerEngine = await this.buildBlockerEngine();
    }
    console.log('this.blockerEngine ready===>', this.blockerEngine);
    return this.blockerEngine;
  }

  buildEngine(rules: Rule[]): Engine {
    this.engine = new Engine();
    for (const rule of rules) {
      this.engine.addRule(rule);
    }
    return this.engine;
  }

  async buildBlockerEngine(): Promise<Engine> {
    await this.getBlockerRules();
    this.blockerEngine = new Engine();
    for (const blockerRule of this.blockerRules) {
      this.blockerEngine.addRule(blockerRule);
    }
    return this.blockerEngine;
  }

  // async getRules(): Promise<RuleEntity[]> {
  async getRules() {
    try {
      // let rulesData = await this.rulesRepository.getRules();
      let rulesData = await this.rulesRepository.getRules();

      // let rulesJson=rulesData.map((ele)=>ele.rulesJson) as Rule[];
      let rulesJson = rulesData.map(ele => ele.rulesJson).flat() as Rule[];

      this.rules = rulesJson;

      return rulesJson;
    } catch (error) {
      console.error('Failed to get Rules', error);
      throw error;
    }
  }

  /**
   * Load and parse all non‐blocker rules from the DB
   */
  async getAllRulesExceptBlocker(): Promise<Rule[]> {
    try {
      // 1) Fetch every rule entity
      // const allEntities: RuleEntity[] = await this.rulesRepository.getRules();
      const cacheData: any = await this.ruleCacheService.getAllRules();
      console.log('cacheData', cacheData);
      const allEntities: RuleEntity[] = cacheData.rules || [];

      // shailesh
      this.ruleWeightageMap = new Map(
        allEntities.map(entity => [entity.id, entity.weightage ?? 0]),
      );

      // 2) Filter out blockers
      const normalEntities = allEntities.filter(entity => !entity.blocker);

      // 3) Parse each JSON blob into Rule objects
      const parsedRules: Rule[] = normalEntities.flatMap(entity => {
        try {
          const jsonString = entity.rulesJson;

          // Parse the JSON
          const rawDefs = jsonString as Array<{
            conditions: any;
            event: any;
          }>;

          return rawDefs.map(def => {
            // ensure the event.type matches this entity’s id if missing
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

      // 4) Store and return
      this.rules = parsedRules;
      return parsedRules;
    } catch (error) {
      console.error('Failed to load non-blocker rules from DB', error);
      throw error;
    }
  }

  async getBlockerRules(): Promise<void> {
    try {
      let rulesData = await this.rulesRepository.getBlockerRules();
      // let rulesData = await this.ruleCacheService.getAllRules;
      console.log('rulesData', rulesData);

      // let rulesJson=rulesData.map((ele)=>ele.rulesJson) as Rule[];
      let rulesJson = rulesData.map(ele => ele.rulesJson).flat() as Rule[];
      rulesJson = rulesJson || [];
      this.blockerRules = rulesJson;
    } catch (error) {
      console.error('Failed to get BlockerRules', error);
      throw error;
    }
  }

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
      for (const updateDto of updateDtos) {
        await this.rulesRepository.updateRule(updateDto);
      }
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
    } catch (error) {
      return null;
    }
  }

  async deleteRule(id: string): Promise<void | null> {
    try {
      await this.rulesRepository.deleteRule(id);
    } catch (error) {
      return null;
    }
  }
}
