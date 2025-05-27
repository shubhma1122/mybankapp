import { Inject, Injectable } from '@nestjs/common';
import { DataCollectorInterface } from '../datacollector/datacollector.interface';
import { OnboardingUserDto as onboardingUserDto } from '../dto/onboardinguser.dto';
import { EventRepositoryInterface } from 'src/event/domain/events.repository.interface';
import { AggregatorRepository } from '../infra/aggregator.repository';
import { AggregateDto } from '../dto/aggregate.dto';
import { RulesService } from 'src/rules/service/rules.service';
import { getaggregatedataDto } from '../dto/getaggregatedata.dto';

@Injectable()
export class AggregatorService {
  constructor(
    // private readonly aggregatorRepository: AggregatorRepository,
    @Inject('IEventsRepository')
    private readonly eventRepository: EventRepositoryInterface,
    private readonly ruleService: RulesService,

    @Inject('Collectors') private readonly collectors: DataCollectorInterface[],
    //refer to interface
    private readonly aggregateRepository: AggregatorRepository,
  ) {}

  //change DTO to Dto
  //data => onboardingUser/tbd
  async aggregate(onboardingUser: onboardingUserDto): Promise<void> {
    const aggregateData = new AggregateDto();

    try {
      console.log('onboardingUser', onboardingUser);
      aggregateData.onboardingUser = onboardingUser;

      // await this.collectData(onboardingUser, aggregateData);
      // add Promise.all() // done
      // try {} catch (e) {} // done
      try {
        await Promise.all(this.collectors.map(collector => collector.getdata(aggregateData)));
      } catch (e) {
        console.error('Error while collecting data:', e);
      }

      this.aggregateRepository.insertAggregatedData({
        uniqueId: onboardingUser.uniqueId,
        visitorId: onboardingUser.visitorId,
        sessionId: onboardingUser.sessionId,
        identities: aggregateData.identities,
        // socialmedia: aggregateData.socialMedia,
        darknet: aggregateData.darknet,
        bargadData: aggregateData.bargadData,
        timestamp: new Date(),
      });

      await this.ruleService.runRuleEngine(aggregateData);
    } catch (error) {
      console.log('error', error);
      throw new error();
    }
  }

  async getAggregatedData(
    sessionId: string,
    visitorId: string,
    uniqueId: string,
  ): Promise<getaggregatedataDto | null> {
    try {
      const aggregatedData: getaggregatedataDto = await this.aggregateRepository.getAggregatedData(
        sessionId,
        visitorId,
        uniqueId,
      );
      if (!aggregatedData) {
        return null;
      }

      return aggregatedData;
    } catch (error) {
      throw error;
    }
  }
}
