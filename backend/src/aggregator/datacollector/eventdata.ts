import { EventService } from 'src/event/service/event.service';
import { dataCollectorInterface } from '../domain/datacollector.interface';
import { onboardingUserDTO } from '../dto/onboardinguser.dto';
import { forwardRef, Inject, Injectable } from '@nestjs/common';

@Injectable()
export class EventData implements dataCollectorInterface {
  dataCollectorName: 'eventData';
  constructor(
    @Inject(forwardRef(() => EventService))
    private readonly eventService: EventService,
  ) {}
  async getdata(data: onboardingUserDTO): Promise<any> {
    return await this.eventService.getAllEventsByUniqueId(data);
  }
}
