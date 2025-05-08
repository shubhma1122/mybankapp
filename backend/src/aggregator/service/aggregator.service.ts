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
    } catch (error) {
      console.error('Error in AggregatorService:', error);
    }
  }

  private getIp(eventData: any): any {
    let ipData = eventData.filter((data: any) => {
      if (data.name === 'ipData') {
        return data.datapoints.globalIP;
      }
    });
    return ipData[0].datapoints.globalIP;
  }

  //dataCollector => collectData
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
