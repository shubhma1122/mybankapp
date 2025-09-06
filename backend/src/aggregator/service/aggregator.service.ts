import { Inject, Injectable } from '@nestjs/common';
import { DataCollectorInterface } from '../domain/datacollector.interface';
import { OnboardingUserDto } from '../dto/onboardinguser.dto';
import { AggregatorRepository } from '../infra/aggregator.repository';
import { AggregateDto } from '../dto/aggregate.dto';
import { RulesService } from '../../rules/service/rules.service';
import { getaggregatedataDto } from '../dto/getaggregatedata.dto';
import { Logger } from 'nestjs-pino';
import { EfrEnricher } from '../enricher/efrenricher';

@Injectable()
export class AggregatorService {
  constructor(
    private readonly ruleService: RulesService,
    private readonly logger: Logger,
    private readonly efrEnricher: EfrEnricher,

    @Inject('Collectors') private readonly collectors: DataCollectorInterface[],
    private readonly aggregateRepository: AggregatorRepository,
  ) {}
  async aggregate(onboardingUser: OnboardingUserDto): Promise<void> {
    const aggregateData = new AggregateDto();

    try {
      this.logger.debug('OnBoarding User info', onboardingUser);
      aggregateData.OnboardingUser = onboardingUser;

      try {
        this.logger.log('Data collection started');
        await Promise.all(this.collectors.map(collector => collector.getdata(aggregateData)));

        await this.efrEnricher.enrich(aggregateData);
      } catch (e) {
        this.logger.error(e, 'Error while collecting data:');
      }

      await this.aggregateRepository.insertAggregatedData({
        uniqueId: onboardingUser.uniqueId,
        visitorId: onboardingUser.visitorId,
        sessionId: onboardingUser.sessionId,
        identities: aggregateData.Identities,
        socialMedia: aggregateData.SocialMedia,
        darknet: aggregateData.Darknet,
        bargadData: aggregateData.BargadData,
        relationshipNetwork: aggregateData.RelationshipNetwork,
        socialMedia: aggregateData.SocialMedia,
        timestamp: new Date(),
      });

      this.logger.log('Inserting Aggregate Data in DB success');
      this.logger.log('Rule Engine excution Started');
      await this.ruleService.runRuleEngine(aggregateData);
    } catch (error) {
      this.logger.error(error, 'Error in aggregation');
      throw new Error('Error in aggregation', error);
    }
  }

  async getAggregatedData(
    sessionId: string,
    visitorId: string,
    uniqueId: string,
  ): Promise<getaggregatedataDto | null> {
    try {
      this.logger.log('Aggregation Data collection started');
      const aggregatedData: getaggregatedataDto = await this.aggregateRepository.getAggregatedData(
        sessionId,
        visitorId,
        uniqueId,
      );
      if (!aggregatedData) {
        this.logger.warn('No aggregation data retrived, returned as null');
        return null;
      }

      this.logger.log('Aggregation data retrived successfully');
      return aggregatedData;
    } catch (error) {
      this.logger.error(error, 'Error in retrieving event Data');
      throw new Error('Error in retrieving event Data', error);
    }
  }
}
