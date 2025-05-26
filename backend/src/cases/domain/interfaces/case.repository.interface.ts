import { CaseQueryDto } from 'src/cases/dto/casequery.dto';
import { CaseEntity, CreateCaseEntity } from '../entities/case.entity';
import { GetCaseSummaryInfoEntity, UpdateCaseSummaryEntity } from '../entities/casesummary.entity';
import { UpdateCaseStatusActionDto } from 'src/cases/dto/updatestatusaction.dto';
import { CaseRulesEntity, CreateCaseRulesEntity } from '../entities/caserules.entity';

export interface CaseRepositoryInterface {
  getAllCases(query: CaseQueryDto): Promise<CaseEntity[]>;
  getPriorityCases(query: CaseQueryDto): Promise<CaseEntity[]>;
  getStatusCases(query: CaseQueryDto): Promise<CaseEntity[]>;
  getPriorityStausCases(query: CaseQueryDto): Promise<CaseEntity[]>;
  getCaseDetails(caseId: number): Promise<CaseEntity>;
  getCaseRules(caseId: number): Promise<CaseRulesEntity[]>;
  createCase(
    uniqueId: string,
    overall_score: number,
    risk_category: any,
    sessionId: string,
    visitorId: string,
  ): Promise<number | undefined>;
  createCaseRules(caseRules: CreateCaseRulesEntity): Promise<void>;
  getCaseSummaryInfo(): Promise<GetCaseSummaryInfoEntity>;
  updateCase(id: number, data: CreateCaseEntity): Promise<CaseEntity>;
  updateCaseSummary(id: number, data: UpdateCaseSummaryEntity): Promise<void>;
}
