import { CaseQueryDto } from 'src/cases/dto/casequery.dto';
import { CaseEntity } from '../entities/case.entity';
import { GetCaseSummaryInfoEntity } from '../entities/casesummary.entity';

export interface CaseRepositoryInterface {
  getAllCases(query: CaseQueryDto): Promise<CaseEntity[]>;
  getPriorityCases(query: CaseQueryDto): Promise<CaseEntity[]>;
  getStatusCases(query: CaseQueryDto): Promise<CaseEntity[]>;
  getPriorityStausCases(query: CaseQueryDto): Promise<CaseEntity[]>;
  getCaseDetails(caseId: number): Promise<CaseEntity>;
  getCaseRules(caseId: number): Promise<any>;
  createCase(uniqueId: string, overall_score: any, risk_category: any): Promise<any>;
  createCaseRules(caseRules: any): Promise<any>;
  getCaseSummaryInfo(): Promise<GetCaseSummaryInfoEntity | null>;
}
