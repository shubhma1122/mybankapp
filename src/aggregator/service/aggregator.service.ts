import { Inject, Injectable } from '@nestjs/common';
import { IEventRepository } from 'src/event/domain/events.repository.interface';
import { socialLinks } from '../dataenricher/sociallinks';
import { dataEnricherInterface } from '../domain/dataenricher.interface';


@Injectable()
export class AggregatorService {

  constructor(
    // private readonly aggregatorRepository: AggregatorRepository,
    @Inject('IEventsRepository') private readonly eventRepository: IEventRepository,
    private readonly socialLinks: socialLinks,
  ) {
    
  }

  async aggregate(data: any): Promise<any> {
    try {
      let eventData = await this.getEventData(data);
      console.log("eventDatfwewefa",eventData);
      const enrichedData = await this.dataEnricher(data);
      console.log(enrichedData)
      return eventData;
    } catch (error) {
      console.error('Error in AggregatorService:', error);
      throw error; // Rethrow the error to be handled by the caller
    }
  }

  private async getEventData(data: any): Promise<any> {
    try {
      const result = await this.eventRepository.getEventData(data); ///need to change to event repository
      console.log("result", result);
      return result;
    } catch (error) {
      console.error('Error fetching event data:', error);
      throw error;
    }
  }

  private getIp(eventData: any): any {
    let ipData = eventData.map((data: any) => {
      return data.webMain.ip;
    }
    );
    return ipData;
  }

  private async dataEnricher(data: any): Promise<any> {
    const obj: any = new Map();
    const dataEnricher:dataEnricherInterface[] = [
      this.socialLinks
    ] 

    dataEnricher.forEach(async (enricher) => {
      const enricherName = enricher.dataEnricher;
      const enrichedData = await enricher.getdata(data)
      obj[enricherName] = enrichedData;
    })
    return obj;
  }
}
