import { Inject, Injectable } from '@nestjs/common';
import { IEventRepository } from 'src/event/domain/events.repository.interface';
import { socialLinks } from '../datacollector/sociallinks';
import { dataCollectorInterface } from '../domain/datacollector.interface';
import { onboardingUserDTO } from '../dto/onboardinguser.dto';

@Injectable()
export class AggregatorService {
  constructor(
    // private readonly aggregatorRepository: AggregatorRepository,
    @Inject('IEventsRepository')
    private readonly eventRepository: IEventRepository,
    private readonly socialLinks: socialLinks,
  ) {}

  async aggregate(data: any): Promise<any> {
    try {
      let eventData = await this.getEventData(data);
      let formattedData = this.dataFormatter(eventData);
      let ipaddress = this.getIp(eventData);
      data.ip= ipaddress
      // console.log("data",data)
      // console.log('eventDatfwewefa', eventData);
      const enrichedData = await this.dataCollector(data);
      // console.log(enrichedData);
      return eventData;
    } catch (error) {
      console.error('Error in AggregatorService:', error);
      throw error; // Rethrow the error to be handled by the caller
    }
  }

  private async getEventData(data: any): Promise<any> {
    try {
      const result = await this.eventRepository.getEventDataByUniqueId(data); ///need to change to event repository
      // console.log('result', result);
      return result;
    } catch (error) {
      console.error('Error fetching event data:', error);
      throw error;
    }
  }

  private getIp(eventData: any): any {
    let ipData = eventData.filter((data: any) => {
      if(data.name ==="ipData"){
       return data.datapoints.globalIP;
      }
    }
    );
    console.log(ipData)
    return ipData[0].datapoints.globalIP;
  }

  private async dataCollector(data: onboardingUserDTO): Promise<any> {
    const obj: any = new Map();
    const dataCollector: dataCollectorInterface[] = [this.socialLinks];

    dataCollector.forEach(async (enricher) => {
      const dataCollectorName = enricher.dataCollectorName;
      const collectedData = await enricher.getdata(data);
      obj[dataCollectorName] = collectedData;
    });
    return obj;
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
  
}
