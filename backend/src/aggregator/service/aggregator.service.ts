import { Inject, Injectable } from '@nestjs/common';
import { DataCollectorInterface } from '../domain/datacollector.interface';
import { OnboardingUserDto } from '../dto/onboardinguser.dto';
import { EventRepositoryInterface } from 'src/event/domain/events.repository.interface';
import { AggregatorRepository } from '../infra/aggregator.repository';
import { AggregateDto } from '../dto/aggregate.dto';
import { RulesService } from 'src/rules/service/rules.service';
import { getaggregatedataDto } from '../dto/getaggregatedata.dto';
import { Logger } from 'nestjs-pino';

@Injectable()
export class AggregatorService {
  constructor(
    @Inject('IEventsRepository')
    private readonly eventRepository: EventRepositoryInterface,
    private readonly ruleService: RulesService,
    private readonly logger: Logger,

    @Inject('Collectors') private readonly collectors: DataCollectorInterface[],
    //refer to interface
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
        this.logger.log('Data Collection Completed');
      } catch (e) {
        this.logger.error(e, 'Error while collecting data:');
      }

      await this.aggregateRepository.insertAggregatedData({
        uniqueId: onboardingUser.uniqueId,
        visitorId: onboardingUser.visitorId,
        sessionId: onboardingUser.sessionId,
        identities: aggregateData.Identities,
        // socialmedia: aggregateData.socialMedia,
        darknet: aggregateData.Darknet,
        bargadData: aggregateData.BargadData,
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
