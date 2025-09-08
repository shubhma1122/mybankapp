import { DrizzleService } from 'src/db/drizzle.service';
import { and, eq } from 'drizzle-orm';
import { caseRules, caseSummaryInfo, caseTable } from 'src/db/schema';
import { CaseEntity, CreateCaseEntity } from '../domain/entities/case.entity';
import { CaseRulesEntity, CreateCaseRulesEntity } from '../domain/entities/caserules.entity';
import {
  GetCaseSummaryInfoEntity,
  UpdateCaseSummaryEntity,
} from '../domain/entities/casesummary.entity';
import { Injectable } from '@nestjs/common';
import { CaseQueryDto } from '../dto/casequery.dto';
import { CaseRepositoryInterface } from '../domain/interfaces/case.repository.interface';
import { ArangoService } from 'src/db/arango.service';

@Injectable()
export class CaseRepository implements CaseRepositoryInterface {
  constructor(
    private readonly drizzleService: DrizzleService,
    private readonly arangoService: ArangoService,
  ) {}

  async getAllCases(): Promise<CaseEntity[]> {
    try {
      const casesList = await this.drizzleService.db.select().from(caseTable).orderBy(caseTable.id);

      return casesList;
    } catch (error) {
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
      throw error;
    }
  }

  async getCaseRules(caseId: number): Promise<CaseRulesEntity[]> {
    try {
      const caseRulesDetails = await this.drizzleService.db
        .select()
        .from(caseRules)
        .where(eq(caseRules.caseId, caseId));
      return caseRulesDetails;
    } catch (error) {
      throw error;
    }
  }

  async createCase(
    uniqueId: any,
    sessionId: string,
    visitorId: string,
    graphCaseId: string,
    overall_score: any,
    risk_category: any,
  ): Promise<number | undefined> {
    try {

      const caseData: CreateCaseEntity = {
        sessionId: sessionId,
        visitorId: visitorId,
        graphCaseId,
        assignee: null,
        riskCategory: risk_category,
        leadId: uniqueId,
        lastAction: risk_category === 'P1' ? 'Freezed' : risk_category === 'P5' ? 'Pass' : null,
        status: risk_category === 'P1' || 'P5' ? 'Closed' : 'New',
        overAllScore: overall_score,
        createdAt: new Date().toISOString(),
        createdTime: new Date().toTimeString(),
        updatedAt: null,
        caseNote: null,
        endTime: new Date().toISOString(),
        closedTime: null,
      };

      let caseId = await this.drizzleService.db
        .insert(caseTable)
        .values(caseData)
        .returning({ id: caseTable.id });

      return caseId[0].id;
    } catch (error) {
      throw error;
    }
  }

  async createCaseRules(caseRulesDetails: CreateCaseRulesEntity): Promise<void> {
    try {
      await this.drizzleService.db.insert(caseRules).values(caseRulesDetails);
    } catch (error) {
      throw error;
    }
  }

  async getCaseSummaryInfo(): Promise<GetCaseSummaryInfoEntity> {
    try {
      return (await this.drizzleService.db.select().from(caseSummaryInfo))[0];
      // return summaryInfo;
    } catch (error) {
      throw new Error('Error fetching case summary info');
      // return;
    }
  }
  async updateCaseSummary(summaryId: number, data: UpdateCaseSummaryEntity): Promise<void> {
    try {
      await this.drizzleService.db
        .update(caseSummaryInfo)
        .set(data)
        .where(eq(caseSummaryInfo.id, summaryId));
    } catch (error) {
      throw new Error('Error updating case summary info table');
    }
  }

  async updateCase(id: number, body: CreateCaseEntity): Promise<CaseEntity> {
    try {
      let updatedCase = await this.drizzleService.db
        .update(caseTable)
        .set(body)
        .where(eq(caseTable.id, id));
      return updatedCase;
    } catch (error) {
      throw new Error('Error updating case table');
    }
  }

}