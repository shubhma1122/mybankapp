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

  async getCaseRules(caseId: string): Promise<any> {
    try {
      const numericCaseId = Number(caseId);
      return await this.caseRepository.getCaseRules(numericCaseId);
    } catch (error) {
      console.error('Error fetching case details from DB', error);
      throw error;
    }
  }

  async createCase(caseData: any): Promise<void> {
    try {
      const { rulesResult, uniqueId, totalScore, overallPercentage } = caseData;

      console.log(caseData);

      let risk_category = '';
      if (overallPercentage > 90 && overallPercentage <= 90) {
        risk_category = 'P1';
      } else if (overallPercentage >= 70 && overallPercentage < 90) {
        risk_category = 'P2';
      } else if (overallPercentage >= 50 && overallPercentage < 70) {
        risk_category = 'P3';
      } else if (overallPercentage >= 40 && overallPercentage < 50) {
        risk_category = 'P4';
      } else {
        risk_category = 'P5';
      }
      console.log('riskCategory', risk_category);
      let caseId = await this.caseRepository.createCase(uniqueId, totalScore, risk_category);

      const rulesWithCaseId = rulesResult.map(ruleObj => ({
        caseId: caseId,
        ruleId: Number(ruleObj.rule), // convert to integer if it's a string
        score: ruleObj.score,
      }));
      await this.caseRepository.createCaseRules(rulesWithCaseId);
    } catch (error) {
      console.error('Error creating case in DB', error);
      throw error;
    }
  }
}
