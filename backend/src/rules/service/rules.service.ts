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

    this.getBlockerRules();
    this.getBlockerEngine();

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
        return rulesResult;
      } else {
        rulesResult.push({
          rule: event.type,
          score: event.params.score,
        });
      }

      // if (event.params.score === 100) return rulesResult;
    }

    this.getRules();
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
  getRules() {
    try {
      // return await this.rulesRepository.getRules();
      this.rules = [
        // Email Disposable
        new Rule({
          conditions: {
            all: [
              {
                fact: 'identities.email.email_disposable',
                operator: 'equal',
                value: true,
              },
            ],
          },
          event: {
            type: '1',
            params: {
              score: 100,
            },
          },
        }),
        new Rule({
          conditions: {
            all: [
              {
                fact: 'identities.email.email_disposable',
                operator: 'equal',
                value: false,
              },
            ],
          },
          event: {
            type: '1',
            params: { score: 0 },
          },
        }),

        // Email First Name
        new Rule({
          conditions: {
            all: [
              {
                fact: 'identities.email.email_first_name',
                operator: 'equal',
                value: 'mak',
              },
            ],
          },
          event: {
            type: '2',
            params: { score: 0 },
          },
        }),
        new Rule({
          conditions: {
            all: [
              {
                fact: 'identities.email.email_first_name',
                operator: 'notEqual',
                value: 'mak',
              },
            ],
          },
          event: {
            type: '2',
            params: { score: 100 },
          },
        }),

        // Email Suspect
        new Rule({
          conditions: {
            all: [
              {
                fact: 'identities.email.email_suspect',
                operator: 'equal',
                value: true,
              },
            ],
          },
          event: {
            type: '3',
            params: { score: 100 },
          },
        }),
        new Rule({
          conditions: {
            all: [
              {
                fact: 'identities.email.email_suspect',
                operator: 'equal',
                value: false,
              },
            ],
          },
          event: {
            type: '3',
            params: { score: 0 },
          },
        }),

        // Email SMTP Score
        new Rule({
          name: 'SMTP Score',
          conditions: {
            all: [
              {
                fact: 'identities.email.email_smtp_score',
                operator: 'equal',
                value: -1,
              },
            ],
          },
          event: {
            type: '4',
            params: { score: 200 },
          },
        }),
        new Rule({
          name: 'SMTP Score',
          conditions: {
            all: [
              {
                fact: 'identities.email.email_smtp_score',
                operator: 'equal',
                value: 0,
              },
            ],
          },
          event: {
            type: '4',
            params: { score: 150 },
          },
        }),
        new Rule({
          name: 'SMTP Score',
          conditions: {
            all: [
              {
                fact: 'identities.email.email_smtp_score',
                operator: 'equal',
                value: 1,
              },
            ],
          },
          event: {
            type: '4',
            params: { score: 100 },
          },
        }),
        new Rule({
          name: 'SMTP Score',
          conditions: {
            all: [
              {
                fact: 'identities.email.email_smtp_score',
                operator: 'equal',
                value: 2,
              },
            ],
          },
          event: {
            type: '4',
            params: { score: 50 },
          },
        }),
        new Rule({
          name: 'SMTP Score',
          conditions: {
            all: [
              {
                fact: 'identities.email.email_smtp_score',
                operator: 'equal',
                value: 3,
              },
            ],
          },
          event: {
            type: '4',
            params: { score: 0 },
          },
        }),
      ];
      return this.rules;
    } catch (error) {
      console.error('Failed to get Rules', error);
      throw error;
    }
  }

  getBlockerRules() {
    try {
      this.blockerRules = [
        // Phone Valid
        new Rule({
          name: 'Phone Valid',
          conditions: {
            all: [
              {
                fact: 'identities.phone.phone_valid',
                operator: 'equal',
                value: true,
              },
            ],
          },
          event: {
            type: '5',
            params: { score: 0 },
          },
        }),
        new Rule({
          name: 'Phone Valid',
          conditions: {
            all: [
              {
                fact: 'identities.phone.phone_valid',
                operator: 'equal',
                value: false,
              },
            ],
          },
          event: {
            type: '5',
            params: { score: 100 },
          },
        }),

        // Phone Fraud Score
        new Rule({
          name: 'Phone Fraud Score - High Risk',
          conditions: {
            all: [
              {
                fact: 'identities.phone.phone_fraud_score',
                operator: 'greaterThan',
                value: 90,
              },
            ],
          },
          event: {
            type: '6',
            params: { score: 100 },
          },
        }),
        new Rule({
          name: 'Phone Fraud Score - Low Risk',
          conditions: {
            all: [
              {
                fact: 'identities.phone.phone_fraud_score',
                operator: 'lessThanInclusive',
                value: 90,
              },
            ],
          },
          event: {
            type: '6',
            params: { score: 0 },
          },
        }),
      ];

      return this.blockerRules;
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
}
