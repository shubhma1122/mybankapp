import { Inject, Injectable } from '@nestjs/common';
import { dataCollectorInterface } from '../datacollector/datacollector.interface';
import { onboardingUserDTO } from '../dto/onboardinguser.dto';
import { EventRepositoryInterface } from 'src/event/domain/events.repository.interface';
import { AggregatorRepository } from '../infra/aggregator.repository';
import { AggregateDto } from '../dto/aggregate.dto';

@Injectable()
export class AggregatorService {
  constructor(
    // private readonly aggregatorRepository: AggregatorRepository,
    @Inject('IEventsRepository')
    private readonly eventRepository: EventRepositoryInterface,
    @Inject('Collectors') private readonly collectors: dataCollectorInterface[],
    private readonly aggregateRepository: AggregatorRepository,
  ) {}

  //change DTO to Dto
  //data => onboardingUser/tbd
  async aggregate(onboardingUser: onboardingUserDTO): Promise<void> {
    const aggregateData = new AggregateDto();

    try {
      console.log('onboardingUser', onboardingUser);
      await this.collectData(onboardingUser, aggregateData);
      this.aggregateRepository.insertAggregatedData({
        uniqueId: onboardingUser.uniqueId,
        identities: aggregateData.identities,
        socialmedia: aggregateData.socilMedia,
        timestamp: new Date(),
      });
    } catch (error) {
      console.error('Error in AggregatorService:', error);
    }
  }

  private async collectData(
    onboardingUser: onboardingUserDTO,
    aggregateData: AggregateDto,
  ): Promise<void> {
    for (const collector of this.collectors) {
      const collectedData = await collector.getdata(
        onboardingUser,
        aggregateData,
      );
    }
  }
}
