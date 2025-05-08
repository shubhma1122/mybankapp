import { Inject, Injectable } from '@nestjs/common';
import { socialLinks } from '../datacollector/sociallinks';
import { dataCollectorInterface } from '../domain/datacollector.interface';
import { onboardingUserDTO } from '../dto/onboardinguser.dto';
import { dataMapperInterface } from '../domain/datamapper.interface';
import { EventData } from '../datacollector/eventdata';
import { EventRepositoryInterface } from 'src/event/domain/events.repository.interface';
import { Category1 } from '../datamapper/category1';
import { AggregatorRepository } from '../infra/aggregator.repository';
import { BargadSDK } from '../datamapper/bargadsdk';

@Injectable()
export class AggregatorService {
  constructor(
    // private readonly aggregatorRepository: AggregatorRepository,
    @Inject('IEventsRepository')
    private readonly eventRepository: EventRepositoryInterface,
    private readonly socialLinks: socialLinks,
    private readonly eventData: EventData,
    private readonly category1: Category1,
    private readonly bargadSDK: BargadSDK,
    private readonly aggregateRepository: AggregatorRepository,
  ) {}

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

  private async getEventData(data: any): Promise<any> {
    try {
      const result = await this.eventRepository.getEventDataByUniqueId(data); ///need to change to event repository
      return result;
    } catch (error) {
      console.error('Error fetching event data:', error);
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

  private async dataCollector(
    data: onboardingUserDTO,
  ): Promise<Map<string, any[]>> {
    const resultMap = new Map<string, any>();
    const dataCollectors: dataCollectorInterface[] = [
      this.socialLinks,
      this.eventData,
    ];

    for (const collector of dataCollectors) {
      const dataCollectorName = collector.dataCollectorName;
      const collectedData = await collector.getdata(data);

      // Append to the array
      resultMap.set(dataCollectorName, collectedData);
    }
    return resultMap;
  }

  private dataFormatter(data: any[]): Map<string, any[]> {
    const formattedData = new Map<string, any[]>();

    data.forEach((item: any) => {
      const current = formattedData.get(item.name) || [];
      current.push(item.datapoints);
      formattedData.set(item.name, current);
    });
    return formattedData;
  }

  private MapData(data: Map<string, any[]>): Map<string, any[]> {
    const mappedData = new Map<string, any[]>();
    const dataMapper: DataMapperInterface[] = [];
    // const dataMappper = data.forEach((value, key) => {
    //   if (key === 'formTime') {
    //     const formTimeData = value.map((item) => {
    //       return {
    //         email: item.email,
    //         ip: item.ip,
    //       };
    //     });
    //     mappedData.set(key, formTimeData);
    //   } else {
    //     mappedData.set(key, value);
    //   }
    // });
    return mappedData;
  }
}
