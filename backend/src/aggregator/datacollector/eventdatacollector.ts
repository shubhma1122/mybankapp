import { EventService } from 'src/event/service/event.service';
import { dataCollectorInterface } from './datacollector.interface';
import { onboardingUserDTO } from '../dto/onboardinguser.dto';
import { forwardRef, Inject, Injectable } from '@nestjs/common';

@Injectable()
//EventData=>EventDataCollector
export class EventData implements dataCollectorInterface {
  constructor(
    @Inject(forwardRef(() => EventService))
    private readonly eventService: EventService,
  ) {}
  async getdata(data: onboardingUserDTO): Promise<any> {
    //Change this to return DTO
    return await this.eventService.getAllEventsByUniqueId(data);
  }
}
