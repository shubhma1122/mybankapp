import { Inject, Injectable } from '@nestjs/common';
import { RulesRepositoryInterface } from '../domain/interfaces/rules.repository.interface';
import { UpdateRuleDto } from '../dto/updaterule.dto';
import { RuleEntity } from '../domain/entities/rules.entity';
import { Engine, Rule } from 'json-rules-engine';
import { AggregateDto } from 'src/aggregator/dto/aggregate.dto';
import { flatten } from 'flat';
import { CasesService } from 'src/cases/service/cases.service';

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

  constructor(
    @Inject('RulesRepositoryInterface')
    private readonly rulesRepository: RulesRepositoryInterface,
    private readonly caseService: CasesService,
  ) {}

  async runRuleEngine(facts: AggregateDto) {
    const ruleWeightageMap = new Map([
      [1, 25],
      [2, 50],
      [3, 75],
      // Add more rules as needed
    ]);

    let rulesResult: RuleResult[] = [];

    const flattenedFacts = flatten(facts);
    // console.log('Flattened Facts:', flattenedFacts);

    // this.getBlockerRules();
    // this.getBlockerEngine();

    // var { events } = await this.blockerEngine.run(flattenedFacts);
    // const blockerEvents = events;

    // for (const event of blockerEvents) {
    //   if (event.params.score === 100) {
    //     rulesResult = [
    //       {
    //         rule: event.type,
    //         score: event.params.score,
    //       },
    //     ];
    //     return rulesResult;
    //   } else {
    //     rulesResult.push({
    //       rule: event.type,
    //       score: event.params.score,
    //     });
    //   }

    // if (event.params.score === 100) return rulesResult;
    // }

    // this.getRules();
    await this.getAllRulesExceptBlocker();
    this.getEngine();

    var { events } = await this.engine.run(flattenedFacts);

    for (const event of events) {
      const weightage = ruleWeightageMap.get(Number(event.type));

      rulesResult.push({
        rule: event.type,
        score: (event.params.score * weightage!) / 100,
      });
    }

    console.log('Final Result:', rulesResult);

    const totalScore = rulesResult.reduce((sum, curr) => sum + curr.score, 0);
    const overallPercentage = (totalScore / (rulesResult.length * 100)) * 100;

    let ruleEngineResult = {
      rulesResult,
      totalScore,
      overallPercentage,
      uniqueId: facts.onboardingUser.uniqueId,
    };

    this.caseService.createCase(ruleEngineResult);
  }

  getEngine(): Engine {
    if (!this.engine) {
      this.engine = this.buildEngine(this.rules);
    }
    return this.engine;
  }

  getBlockerEngine(): Engine {
    if (!this.blockerEngine) {
      this.blockerEngine = this.buildBlockerEngine(this.blockerRules);
    }
    return this.blockerEngine;
  }

  buildEngine(rules: Rule[]): Engine {
    this.engine = new Engine();
    for (const rule of rules) {
      this.engine.addRule(rule);
    }
    return this.engine;
  }

  buildBlockerEngine(blockerRules: Rule[]): Engine {
    this.blockerEngine = new Engine();
    for (const blockerRule of blockerRules) {
      this.blockerEngine.addRule(blockerRule);
    }
    return this.blockerEngine;
  }

  // async getRules(): Promise<RuleEntity[]> {
  async getRules() {
    try {
      let rulesData = await this.rulesRepository.getRules();
      console.log('rulesData', rulesData);
      // let rulesJson=rulesData.map((ele)=>ele.rulesJson) as Rule[];
      let rulesJson = rulesData.map(ele => ele.rulesJson).flat() as Rule[];

      this.rules = rulesJson;
      console.log('mak', this.rules);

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
      const allEntities: RuleEntity[] = await this.rulesRepository.getRules();

      // 2) Filter out blockers
      const normalEntities = allEntities.filter(entity => !entity.blocker);

      // 3) Parse each JSON blob into Rule objects
      const parsedRules: Rule[] = normalEntities.flatMap(entity => {
        try {
          // Assert that rulesJson is a string
          const jsonString = entity.rulesJson as string;

          // Parse the JSON
          const rawDefs = JSON.parse(jsonString) as Array<{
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

  async getBlockerRules() {
    try {
      let rulesData = await this.rulesRepository.getBlockerRules();
      // let rulesJson=rulesData.map((ele)=>ele.rulesJson) as Rule[];
      let rulesJson = rulesData.map(ele => ele.rulesJson).flat() as Rule[];

      this.blockerRules = rulesJson;

      return rulesJson;
    } catch (error) {
      console.error('Failed to get BlockerRules', error);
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
}
