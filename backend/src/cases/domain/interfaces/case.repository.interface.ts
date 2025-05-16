import { CaseQueryDto } from 'src/cases/dto/casequery.dto';
import { CaseEntity } from '../entities/case.entity';

export interface CaseRepositoryInterface {
  getAllCases(query: CaseQueryDto): Promise<CaseEntity[]>;
  getPriorityCases(query: CaseQueryDto): Promise<CaseEntity[]>;
  getStatusCases(query: CaseQueryDto): Promise<CaseEntity[]>;
  getPriorityStausCases(query: CaseQueryDto): Promise<CaseEntity[]>;
  getCaseDetails(caseId: number): Promise<CaseEntity>;
}
