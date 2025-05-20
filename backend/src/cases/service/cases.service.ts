import { Inject, Injectable } from '@nestjs/common';
import { CaseDto } from '../dto/case.dto';
import { CaseQueryDto } from '../dto/casequery.dto';
import { CaseRepositoryInterface } from '../domain/interfaces/case.repository.interface';
import { CaseEntity } from '../domain/entities/case.entity';

@Injectable()
export class CasesService {
  constructor(
    @Inject('CaseRepositoryInterface')
    private readonly caseRepository: CaseRepositoryInterface, // Assuming you have a CaseRepositoryInterface
  ) {}

  async getCases(query: CaseQueryDto): Promise<CaseEntity[]> {
    try {
      const { priority, status } = query;

      if (!priority && !status) {
        return await this.caseRepository.getAllCases(query);
      } else if (!priority && status) {
        return await this.caseRepository.getStatusCases(query);
      } else if (priority && !status) {
        return await this.caseRepository.getPriorityCases(query);
      } else {
        return await this.caseRepository.getPriorityStausCases(query);
      }
    } catch (error) {
      console.error('Error fetching cases from Db', error);
      throw error;
    }
  }

  async getCaseDetails(caseId: string): Promise<CaseEntity> {
    try {
      const numericCaseId = Number(caseId);
      return await this.caseRepository.getCaseDetails(numericCaseId);
    } catch (error) {
      console.error('Error fetching case details from DB', error);
      throw error;
    }
  }
}
