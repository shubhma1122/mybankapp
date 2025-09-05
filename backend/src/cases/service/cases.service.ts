import { forwardRef, Inject, Injectable, Logger } from '@nestjs/common';
import { CaseDto } from '../dto/case.dto';
import { CaseQueryDto } from '../dto/casequery.dto';
import { CaseRepositoryInterface } from '../domain/interfaces/case.repository.interface';
import { RulesService } from 'src/rules/service/rules.service';
import { CaseSummaryDto } from '../dto/casesummary.dto';
import { CaseDetailsDto } from '../dto/casedetails.dto';
import { UpdateCaseStatusActionDto } from '../dto/updatestatusaction.dto';
import { CaseEntity, CreateCaseEntity } from '../domain/entities/case.entity';
import { AggregatedEntryDTO } from 'src/aggregator/dto/aggregateentry.dto';
import { AggregatorService } from 'src/aggregator/service/aggregator.service';
import { GraphCaseRepositoryInterface } from '../domain/interfaces/graphcase.repository.interface';
import { UserData } from 'src/aggregator/dto/relationshipnetwork.dto';
import { GraphResultDTO } from 'src/aggregator/dto/graphresult.dto';
import axios from 'axios';
import { PinoLogger } from 'nestjs-pino';

@Injectable()
export class CasesService {
  constructor(
    @Inject('CaseRepositoryInterface')
    private readonly caseRepository: CaseRepositoryInterface,
    @Inject('GraphCaseRepositoryInterface')
    private readonly graphCaseRepository: GraphCaseRepositoryInterface,
    @Inject(forwardRef(() => AggregatorService))
    private readonly aggregator: AggregatorService,
    @Inject(forwardRef(() => RulesService))
    private readonly ruleService: RulesService,
    private readonly logger: PinoLogger,
  ) {}

  async getCases(query: CaseQueryDto): Promise<CaseDto[]> {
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
      throw error;
    }
  }

  async getCaseDetails(caseId: string): Promise<CaseDetailsDto> {
    try {
      const numericCaseId = Number(caseId);

      let caseDetails = await this.caseRepository.getCaseDetails(numericCaseId);
      if (caseDetails.status === 'New') {
        let summaryData = {
          currentStatus: caseDetails.status!,
          updateStatus: 'Opened',
          updateAction: null,
          riskCategory: caseDetails.riskCategory!,
          caseNote: '',
        };
        await this.setActionAndStatus(caseDetails.id, summaryData);
      }

      caseDetails = await this.caseRepository.getCaseDetails(numericCaseId);
      const caseRulesDetails = await this.caseRepository.getCaseRules(numericCaseId);
      let aggregatedData = await this.aggregator.getAggregatedData(
        caseDetails.sessionId!,
        caseDetails.visitorId!,
        caseDetails.leadId!,
      );

      const mappedAggregatedData: { data: AggregatedEntryDTO[] } = {
        data: [],
      };

      let id = 1;

      // Loop through each top-level key you want to extract
      ['identities', 'bargadData', 'darknet', 'relationshipNetwork', 'socialMedia'].forEach(
        category => {
          if (aggregatedData![category]) {
            mappedAggregatedData.data.push({
              id: id++,
              category: category.charAt(0).toUpperCase() + category.slice(1),
              data: aggregatedData![category],
            });
          }
        },
      );

      const caseRules = await Promise.all(
        caseRulesDetails.map(async cr => {
          const ruleData = await this.ruleService.getRuleById(cr.ruleId);
          return {
            category: ruleData?.category ?? null,
            isCustom: ruleData?.isCustom ?? null,
            name: ruleData?.name ?? null,
            score: cr.score,
            isBlocker: ruleData?.blocker ?? false,
            description: ruleData?.description,
          };
        }),
      );

      return {
        caseData: caseDetails,
        caseRules: caseRules,
        aggregatedData: mappedAggregatedData,
      };
    } catch (error) {
      throw error;
    }
  }

  // async getCaseRules(caseId: string): Promise<any> {
  //   try {
  //     const numericCaseId = Number(caseId);
  //     return await this.caseRepository.getCaseRules(numericCaseId);
  //   } catch (error) {
  //     console.error('Error fetching case details from DB', error);
  //     throw error;
  //   }
  // }

  async createCase(caseData: any): Promise<void> {
    try {
      const { rulesResult, uniqueId, totalScore, overallPercentage, aggregateData } = caseData;
      this.logger.info('Creating case data');
      let risk_category = '';
      if (overallPercentage >= 90) {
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
      let caseId = await this.caseRepository.createCase(
        uniqueId,
        aggregateData.OnboardingUser.sessionId,
        aggregateData.OnboardingUser.visitorId,
        aggregateData.OnboardingUser.graphCaseId,
        totalScore,
        risk_category,
      );

      if (caseId) {
        await this.graphCaseRepository.update_caseid_riskscore(
          aggregateData.OnboardingUser.graphCaseId,
          caseId,
          risk_category,
        );
      }

      let caseSummaryData = {
        currentStatus: null,
        updateStatus: risk_category === 'P1' || risk_category === 'P5' ? 'Closed' : 'New',
        updateAction: risk_category === 'P5' ? 'Pass' : risk_category === 'P1' ? 'Freezed' : null,
        riskCategory: risk_category,
        caseNote: '',
      };

      await this.setActionAndStatus(caseId!, caseSummaryData);

      const rulesWithCaseId = rulesResult.map(ruleObj => ({
        caseId: caseId,
        ruleId: Number(ruleObj.rule), // convert to integer if it's a string
        score: ruleObj.score,
      }));
      await this.caseRepository.createCaseRules(rulesWithCaseId);

      if (risk_category === 'P5' || risk_category === 'P1') {
        this.logger.info('Sending to webhook for case close:', caseId);
        const message = 'case.auto.created';

        await this.sendNotification(
          message,
          uniqueId,
          caseId,
          risk_category,
          overallPercentage,
          risk_category,
          new Date().toISOString(),
        );
      }
    } catch (error) {
      this.logger.error('Error creating case:', error);
      throw error;
    }
  }

  async getCaseSummaryInfo(): Promise<CaseSummaryDto | null> {
    try {
      const caseSummInfo = this.caseRepository.getCaseSummaryInfo();
      return caseSummInfo;
    } catch (error) {
      return null;
    }
  }

  async updateCase(id: number, body: UpdateCaseStatusActionDto): Promise<CaseEntity | undefined> {
    console.log('Inside updateCase method with id:', id);
    try {
      let data: CreateCaseEntity = {
        status: body.updateStatus,
        lastAction: body.updateAction,
        caseNote: body.caseNote,
      };

      const updatedCase = await this.caseRepository.updateCase(id, data);
      if (!updatedCase) {
        throw new Error('Case Not Updated');
      }

      const caseDetails = await this.caseRepository.getCaseDetails(id);
      if (
        caseDetails.status === 'Closed' &&
        caseDetails.riskCategory !== 'P1' &&
        caseDetails.riskCategory !== 'P5'
      ) {
        const message = 'case.manual.updated';

        try {
          this.logger.info(caseDetails.id, 'Sending to webhook for case update');

          await this.sendNotification(
            message,
            caseDetails.leadId,
            caseDetails.id,
            caseDetails.riskCategory,
            caseDetails.overAllScore,
            caseDetails.lastAction === 'Pass' ? 'P5' : 'P1',
            new Date().toISOString(),
          );
        } catch (error) {
          console.error('Failed to send case update notification:', error);
          this.logger.error('Failed to send case update notification:', error);
        }
      }

      return updatedCase;
    } catch (error) {
      throw new Error('Case Not Updated');
    }
  }

  async setActionAndStatus(id: number, body: UpdateCaseStatusActionDto): Promise<void> {
    try {
      // const { currentStatus, updateStatus, updateAction, riskCategory } = body;

      const { riskCategory } = body;

      let caseDetails = await this.caseRepository.getCaseDetails(id);

      if (caseDetails === null) {
        throw new Error('Case Not Found');
      }

      let summaryInfo: CaseSummaryDto = await this.caseRepository.getCaseSummaryInfo();
      let updateCase = await this.updateCase(id, body);

      if (!updateCase) {
        throw new Error('Case Not Updated');
      }

      let updatedSummaryInfo;

      if (riskCategory === 'P1') {
        updatedSummaryInfo = this.updateP1Case(summaryInfo, body);
      } else if (riskCategory === 'P2') {
        updatedSummaryInfo = this.updateP2Case(summaryInfo, body);
      } else if (riskCategory === 'P3') {
        updatedSummaryInfo = this.updateP3Case(summaryInfo, body);
      } else if (riskCategory === 'P4') {
        updatedSummaryInfo = this.updateP4Case(summaryInfo, body);
      } else if (riskCategory === 'P5') {
        updatedSummaryInfo = this.updateP5Case(summaryInfo, body);
      }

      await this.caseRepository.updateCaseSummary(summaryInfo.id, updatedSummaryInfo);
    } catch (error) {
      throw new Error('Case Summary table not updated');
    }
  }

  updateP1Case(summaryInfo: CaseSummaryDto, body: UpdateCaseStatusActionDto): CaseSummaryDto {
    const { currentStatus, updateStatus } = body;
    if (currentStatus === 'New' && summaryInfo.darkRedNew > 0 && summaryInfo.totalNewCase > 0) {
      summaryInfo.darkRedNew = summaryInfo.darkRedNew - 1;
      summaryInfo.totalNewCase = summaryInfo.totalNewCase - 1;
    } else if (
      currentStatus === 'Opened' &&
      summaryInfo.darkRedOpened > 0 &&
      summaryInfo.totalOpenedCase > 0
    ) {
      summaryInfo.darkRedOpened = summaryInfo.darkRedOpened - 1;
      summaryInfo.totalOpenedCase = summaryInfo.totalOpenedCase - 1;
    } else if (
      currentStatus === 'In-Progress' &&
      summaryInfo.darkRedInProgress > 0 &&
      summaryInfo.totalInProgressCase > 0
    ) {
      summaryInfo.darkRedInProgress = summaryInfo.darkRedInProgress - 1;
      summaryInfo.totalInProgressCase = summaryInfo.totalInProgressCase - 1;
    }

    if (updateStatus === 'Opened') {
      summaryInfo.darkRedOpened = summaryInfo.darkRedOpened + 1;
      summaryInfo.totalOpenedCase = summaryInfo.totalOpenedCase + 1;
    } else if (updateStatus === 'In-Progress') {
      summaryInfo.darkRedInProgress = summaryInfo.darkRedInProgress + 1;
      summaryInfo.totalInProgressCase = summaryInfo.totalInProgressCase + 1;
    } else if (updateStatus === 'Closed') {
      summaryInfo.darkRedClosed = summaryInfo.darkRedClosed + 1;
      summaryInfo.totalClosedCase = summaryInfo.totalClosedCase + 1;
    } else if (updateStatus === 'New') {
      summaryInfo.darkRedNew = summaryInfo.darkRedNew + 1;
      summaryInfo.totalNewCase = summaryInfo.totalNewCase + 1;
    }
    return summaryInfo;
  }
  updateP2Case(summaryInfo: CaseSummaryDto, body: UpdateCaseStatusActionDto): CaseSummaryDto {
    const { currentStatus, updateStatus } = body;
    if (currentStatus === 'New' && summaryInfo.redNew > 0 && summaryInfo.totalNewCase > 0) {
      summaryInfo.redNew = summaryInfo.redNew - 1;
      summaryInfo.totalNewCase = summaryInfo.totalNewCase - 1;
    } else if (
      currentStatus === 'Opened' &&
      summaryInfo.redOpened > 0 &&
      summaryInfo.totalOpenedCase > 0
    ) {
      summaryInfo.redOpened = summaryInfo.redOpened - 1;
      summaryInfo.totalOpenedCase = summaryInfo.totalOpenedCase - 1;
    } else if (
      currentStatus === 'In-Progress' &&
      summaryInfo.redInProgress > 0 &&
      summaryInfo.totalInProgressCase > 0
    ) {
      summaryInfo.redInProgress = summaryInfo.redInProgress - 1;
      summaryInfo.totalInProgressCase = summaryInfo.totalInProgressCase - 1;
    }

    if (updateStatus === 'Opened') {
      summaryInfo.redOpened = summaryInfo.redOpened + 1;
      summaryInfo.totalOpenedCase = summaryInfo.totalOpenedCase + 1;
    } else if (updateStatus === 'In-Progress') {
      summaryInfo.redInProgress = summaryInfo.redInProgress + 1;
      summaryInfo.totalInProgressCase = summaryInfo.totalInProgressCase + 1;
    } else if (updateStatus === 'Closed') {
      summaryInfo.redClosed = summaryInfo.redClosed + 1;
      summaryInfo.totalClosedCase = summaryInfo.totalClosedCase + 1;
    } else if (updateStatus === 'New') {
      summaryInfo.redNew = summaryInfo.redNew + 1;
      summaryInfo.totalNewCase = summaryInfo.totalNewCase + 1;
    }
    return summaryInfo;
  }
  updateP3Case(summaryInfo: CaseSummaryDto, body: UpdateCaseStatusActionDto): CaseSummaryDto {
    const { currentStatus, updateStatus } = body;
    if (currentStatus === 'New' && summaryInfo.amberNew > 0 && summaryInfo.totalNewCase > 0) {
      summaryInfo.amberNew = summaryInfo.amberNew - 1;
      summaryInfo.totalNewCase = summaryInfo.totalNewCase - 1;
    } else if (
      currentStatus === 'Opened' &&
      summaryInfo.amberOpened > 0 &&
      summaryInfo.totalOpenedCase > 0
    ) {
      summaryInfo.amberOpened = summaryInfo.amberOpened - 1;
      summaryInfo.totalOpenedCase = summaryInfo.totalOpenedCase - 1;
    } else if (
      currentStatus === 'In-Progress' &&
      summaryInfo.amberInProgress > 0 &&
      summaryInfo.totalInProgressCase > 0
    ) {
      summaryInfo.amberInProgress = summaryInfo.amberInProgress - 1;
      summaryInfo.totalInProgressCase = summaryInfo.totalInProgressCase - 1;
    }

    if (updateStatus === 'Opened') {
      summaryInfo.amberOpened = summaryInfo.amberOpened + 1;
      summaryInfo.totalOpenedCase = summaryInfo.totalOpenedCase + 1;
    } else if (updateStatus === 'In-Progress') {
      summaryInfo.amberInProgress = summaryInfo.amberInProgress + 1;
      summaryInfo.totalInProgressCase = summaryInfo.totalInProgressCase + 1;
    } else if (updateStatus === 'Closed') {
      summaryInfo.amberClosed = summaryInfo.amberClosed + 1;
      summaryInfo.totalClosedCase = summaryInfo.totalClosedCase + 1;
    } else if (updateStatus === 'New') {
      summaryInfo.amberNew = summaryInfo.amberNew + 1;
      summaryInfo.totalNewCase = summaryInfo.totalNewCase + 1;
    }
    return summaryInfo;
  }
  updateP4Case(summaryInfo: CaseSummaryDto, body: UpdateCaseStatusActionDto): CaseSummaryDto {
    const { currentStatus, updateStatus } = body;
    if (currentStatus === 'New' && summaryInfo.greenNew > 0 && summaryInfo.totalNewCase > 0) {
      summaryInfo.greenNew = summaryInfo.greenNew - 1;
      summaryInfo.totalNewCase = summaryInfo.totalNewCase - 1;
    } else if (
      currentStatus === 'Opened' &&
      summaryInfo.greenOpened > 0 &&
      summaryInfo.totalOpenedCase > 0
    ) {
      summaryInfo.greenOpened = summaryInfo.greenOpened - 1;
      summaryInfo.totalOpenedCase = summaryInfo.totalOpenedCase - 1;
    } else if (
      currentStatus === 'In-Progress' &&
      summaryInfo.greenInProgress > 0 &&
      summaryInfo.totalInProgressCase > 0
    ) {
      summaryInfo.greenInProgress = summaryInfo.greenInProgress - 1;
      summaryInfo.totalInProgressCase = summaryInfo.totalInProgressCase - 1;
    }

    if (updateStatus === 'Opened') {
      summaryInfo.greenOpened = summaryInfo.greenOpened + 1;
      summaryInfo.totalOpenedCase = summaryInfo.totalOpenedCase + 1;
    } else if (updateStatus === 'In-Progress') {
      summaryInfo.greenInProgress = summaryInfo.greenInProgress + 1;
      summaryInfo.totalInProgressCase = summaryInfo.totalInProgressCase + 1;
    } else if (updateStatus === 'Closed') {
      summaryInfo.greenClosed = summaryInfo.greenClosed + 1;
      summaryInfo.totalClosedCase = summaryInfo.totalClosedCase + 1;
    } else if (updateStatus === 'New') {
      summaryInfo.greenNew = summaryInfo.greenNew + 1;
      summaryInfo.totalNewCase = summaryInfo.totalNewCase + 1;
    }
    return summaryInfo;
  }
  updateP5Case(summaryInfo: CaseSummaryDto, body: UpdateCaseStatusActionDto): CaseSummaryDto {
    const { currentStatus, updateStatus } = body;
    if (currentStatus === 'New' && summaryInfo.darkGreenNew > 0 && summaryInfo.totalNewCase > 0) {
      summaryInfo.darkGreenNew = summaryInfo.darkGreenNew - 1;
      summaryInfo.totalNewCase = summaryInfo.totalNewCase - 1;
    } else if (
      currentStatus === 'Opened' &&
      summaryInfo.darkGreenOpened > 0 &&
      summaryInfo.totalOpenedCase > 0
    ) {
      summaryInfo.darkGreenOpened = summaryInfo.darkGreenOpened - 1;
      summaryInfo.totalOpenedCase = summaryInfo.totalOpenedCase - 1;
    } else if (
      currentStatus === 'In-Progress' &&
      summaryInfo.darkGreenInProgress > 0 &&
      summaryInfo.totalInProgressCase > 0
    ) {
      summaryInfo.darkGreenInProgress = summaryInfo.darkGreenInProgress - 1;
      summaryInfo.totalInProgressCase = summaryInfo.totalInProgressCase - 1;
    }

    if (updateStatus === 'Opened') {
      summaryInfo.darkGreenOpened = summaryInfo.darkGreenOpened + 1;
      summaryInfo.totalOpenedCase = summaryInfo.totalOpenedCase + 1;
    } else if (updateStatus === 'In-Progress') {
      summaryInfo.darkGreenInProgress = summaryInfo.darkGreenInProgress + 1;
      summaryInfo.totalInProgressCase = summaryInfo.totalInProgressCase + 1;
    } else if (updateStatus === 'Closed') {
      summaryInfo.darkGreenClosed = summaryInfo.darkGreenClosed + 1;
      summaryInfo.totalClosedCase = summaryInfo.totalClosedCase + 1;
    } else if (updateStatus === 'New') {
      summaryInfo.darkGreenNew = summaryInfo.darkGreenNew + 1;
      summaryInfo.totalNewCase = summaryInfo.totalNewCase + 1;
    }
    return summaryInfo;
  }

  async getPaths(graph_case_id: string, k: number): Promise<any> {
    try {
      let graphJSON: any = await this.graphCaseRepository.get_subgraph(graph_case_id, k);

      return graphJSON;
    } catch (err) {
      throw new Error('Error while fetching entity relationship graph for user from ArangoDB');
    }
  }

  async insertUserData(userData: UserData): Promise<string | null> {
    const graph_case_id = await this.graphCaseRepository.insertUserData(userData);
    return graph_case_id;
  }

  async getEfrScore(graph_case_id: string): Promise<GraphResultDTO | null> {
    const result = await this.graphCaseRepository.getEfrScore(graph_case_id);
    return result;
  }
  async sendNotification(
    message: string,
    uniqueId: string | null,
    caseId: number | undefined | null,
    risk_category: string | null,
    overallPercentage: number | null,
    updatedRiskCategory: string | null,
    closedTimestamp?: string | null,
  ) {
    const maxRetries = 3;
    let attempt = 0;
    let success = false;

    const payload = {
      event: message,
      timestamp: new Date().toISOString(),
      data: {
        leadId: uniqueId,
        caseId: caseId,
        riskCategory: risk_category,
        updatedRiskCategory: updatedRiskCategory,
        score: overallPercentage,
        closedTimestamp: closedTimestamp || new Date().toISOString(),
      },
      source: 'Bargad.ai',
      version: '1.0',
    };
    const headers = {
      'x-api-key': process.env.External_API_KEY!,
    };
    while (attempt < maxRetries && success === false) {
      try {
        this.logger.info(`Attempt ${attempt + 1} to send notification`, payload);
        const response = await axios.post(process.env.CASE_URL_NOTIFICATION!, payload, { headers });

        if (response.status === 200 || response.status === 201) {
          success = true;
          this.logger.debug(payload, 'Notification sent successfully');
          return;
        }
        attempt++;
      } catch (error) {
        attempt++;
        if (attempt >= maxRetries && success === false) {
          this.logger.error('Failed to send notification after ${maxRetries} attempts:', error);
          throw new Error('Failed to send notification after 3 attempts');
        }
      }
    }
  }
}
