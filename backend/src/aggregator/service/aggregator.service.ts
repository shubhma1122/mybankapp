import { Inject, Injectable } from '@nestjs/common';
import { dataCollectorInterface } from '../datacollector/datacollector.interface';
import { onboardingUserDTO } from '../dto/onboardinguser.dto';
import { EventRepositoryInterface } from 'src/event/domain/events.repository.interface';
import { AggregatorRepository } from '../infra/aggregator.repository';
import { BargadSDK } from '../datamapper/bargadsdk';
import { AggregateDto } from '../dto/aggregate.dto';

@Injectable()
export class AggregatorService {
  constructor(
    // private readonly aggregatorRepository: AggregatorRepository,
    @Inject('IEventsRepository')
    private readonly eventRepository: EventRepositoryInterface,
    @Inject('Collectors') private readonly collectors: dataCollectorInterface[],
    private readonly bargadSDK: BargadSDK,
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
  async aggregate(data: any): Promise<void> {
    try {
      // let eventData = await this.getEventData(data);
      // let formattedData = this.dataFormatter(eventData);
      // let ipaddress = this.getIp(eventData);
      // data.ip = ipaddress;

      // const finalData = new Map([
      //   ...formattedData.entries(),
      //   ...collectedData.entries(),
      // ]);

      // let mappedData = this.MapData(collectedData);

      const collectedData = await this.dataCollector(data);
      console.log('collectedData', collectedData);

      const aggregatedResult = {};

      const mappedData: DataMapperInterface[] = [
        this.category1,
        this.bargadSDK,
      ];

      for (const category of mappedData) {
        const categoyName = category.categoryName;
        const collecteCategorydData = await category.mapData(collectedData);
        aggregatedResult[categoyName] = collecteCategorydData;
      }

      console.log('aggregatedREsult', aggregatedResult);
      // this.aggregateRepository.insertAggregatedData(aggregatedResult);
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
