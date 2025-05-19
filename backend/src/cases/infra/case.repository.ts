import { DrizzleService } from 'src/db/drizzle.service';
import { and, eq, inArray } from 'drizzle-orm';
import { allRules, caseRules, caseTable } from 'src/db/schema';
import { CaseEntity, CreateCase } from '../domain/entities/case.entity';
import { Injectable } from '@nestjs/common';
import { CaseQueryDto } from '../dto/casequery.dto';
import { CaseRepositoryInterface } from '../domain/interfaces/case.repository.interface';

@Injectable()
export class CaseRepository implements CaseRepositoryInterface {
  constructor(private readonly drizzleService: DrizzleService) {}

  async getAllCases(): Promise<CaseEntity[]> {
    try {
      const casesList = await this.drizzleService.db.select().from(caseTable).orderBy(caseTable.id);

      return casesList;
    } catch (error) {
      console.error('Error fetching cases from DB:', error);
      throw error;
    }
  }

  async getPriorityCases(query: CaseQueryDto): Promise<CaseEntity[]> {
    const { priority } = query;
    try {
      const casesList = await this.drizzleService.db
        .select()
        .from(caseTable)
        .where(eq(caseTable.riskCategory, priority!))
        .orderBy(caseTable.id);

      return casesList;
    } catch (error) {
      console.error('Error fetching priority cases from DB:', error);
      throw error;
    }
  }

  async getStatusCases(query: CaseQueryDto): Promise<CaseEntity[]> {
    const { status } = query;
    try {
      const casesList = await this.drizzleService.db
        .select()
        .from(caseTable)
        .where(eq(caseTable.status, status!))
        .orderBy(caseTable.id);

      return casesList;
    } catch (error) {
      console.error('Error fetching status cases from DB:', error);
      throw error;
    }
  }

  async getPriorityStausCases(query: CaseQueryDto): Promise<CaseEntity[]> {
    const { priority, status } = query;
    try {
      const casesList = await this.drizzleService.db
        .select()
        .from(caseTable)
        .where(and(eq(caseTable.riskCategory, priority!), eq(caseTable.status, status!)))
        .orderBy(caseTable.id);

      return casesList;
    } catch (error) {
      console.error('Error fetching priority and status cases from DB:', error);
      throw error;
    }
  }

  async getCaseDetails(caseId: number): Promise<CaseEntity> {
    try {
      const caseDetails = await this.drizzleService.db
        .select()
        .from(caseTable)
        .where(eq(caseTable.id, caseId))
        .limit(1);

      return caseDetails[0];
    } catch (error) {
      console.error('Error fetching case details from DB:', error);
      throw error;
    }
  }

  async getCaseRules(caseId: number): Promise<any[]> {
    try {
      const caseRulesDetails = await this.drizzleService.db
        .select()
        .from(caseRules)
        .where(eq(caseRules.caseId, caseId));

      if (caseRulesDetails.length === 0) {
        return [];
      }

      const ruleIds = caseRulesDetails.map(cr => cr.ruleId);

      const rulesDetails = await this.drizzleService.db
        .select()
        .from(allRules)
        .where(inArray(allRules.id, ruleIds));

      const rulesMap = new Map<number, (typeof rulesDetails)[0]>();
      rulesDetails.forEach(rule => {
        rulesMap.set(rule.id, rule);
      });

      const response = caseRulesDetails.map(caseRule => {
        const ruleDetail = rulesMap.get(caseRule.ruleId);
        return {
          category: ruleDetail?.category ?? null,
          identifier: caseRule.ruleId,
          name: ruleDetail?.name ?? null,
          score: caseRule.score,
          isBlocker: ruleDetail?.blocker ?? false,
        };
      });

      return response;
    } catch (error) {
      console.error('Error fetching case rules from DB:', error);
      throw error;
    }
  }

  async createCase(
    uniqueId: any,
    overall_score: any,
    risk_category: any,
  ): Promise<number | undefined> {
    try {
      const caseData: CreateCase = {
        assignee: null,
        riskCategory: risk_category,
        leadId: uniqueId,
        lastAction: null,
        status: 'New',
        overAllScore: overall_score,
        createdAt: new Date().toISOString(),
        updatedAt: null,
        caseNote: null,
        endTime: new Date().toISOString(),
        closedTime: null,
      };

      console.log('caseData', caseData);

      let xxx = await this.drizzleService.db
        .insert(caseTable)
        .values(caseData)
        .returning({ id: caseTable.id });
      console.log('xxxx', xxx);
      return xxx[0].id;
    } catch (error) {
      console.log('error', error);
    }
  }

  async createCaseRules(caseRulesDetails: any): Promise<void> {
    try {
      console.log(caseRulesDetails);
      let yyy = await this.drizzleService.db.insert(caseRules).values(caseRulesDetails);
      console.log('yyyyyyyyyyyyyyyy', yyy);
    } catch (error) {
      console.log('errrrrrror', error);
    }
  }
}

// id: serial('id').primaryKey(),  // generate
// assignee: varchar('assignee', { length: 255 }), // assignee
// risk_category: varchar('riskcategory', { length: 100 }), // calculate
// leadId: varchar('leadid', { length: 255 }), // change to leadID or lead No // unique id
// LastAction: varchar('lastaction', { length: 255 }), // change to lastAction // action
// status: varchar('status', { length: 255 }).default('New'), // action
// createdAt: date('createdat').defaultNow(), //
// updatedAt: date('updatedat'),
// CaseNote: text('casenote'), // change to caseNote
// endTime: date('endtime'),
// closedTime: date('closedtime'),
