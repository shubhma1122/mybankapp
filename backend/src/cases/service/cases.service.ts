import { Inject, Injectable } from '@nestjs/common';
import { CaseDto } from '../dto/case.dto';
import { CaseQueryDto } from '../dto/casequery.dto';
import { CaseRepositoryInterface } from '../domain/interfaces/case.repository.interface';

@Injectable()
export class CasesService {
  constructor(
    @Inject('CaseRepositoryInterface')
    private readonly caseRepository: CaseRepositoryInterface, // Assuming you have a CaseRepositoryInterface
  ) {}

  async getCases(query: CaseQueryDto): Promise<CaseDto[]> {
    try {
      const { priority, status } = query;
      console.log(priority, status);

      if (!priority && !status) {
        return await this.caseRepository.getAllCases(query);
      } else if (!priority && status) {
        return await this.caseRepository.getStatusCases(query);
      } else if (priority && !status) {
        return await this.caseRepository.getPriorityCases(query);
      } else {
        console.log(priority, status);
        return await this.caseRepository.getPriorityStausCases(query);
      }
    } catch (error) {
      console.error('Error fetching cases from Db', error);
      throw error;
    }
  }
}
