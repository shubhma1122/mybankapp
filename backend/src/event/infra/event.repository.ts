import { Injectable, Logger } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { DrizzleService } from '../../db/drizzle.service';
import { event } from '../../db/schema';
import { EventRepositoryInterface } from '../domain/events.repository.interface';
import { CreateEventEntity, EventEntity } from '../domain/events.entity';
import { onboardingUserDTO } from 'src/aggregator/dto/onboardinguser.dto';
import { CreateEventDTO } from '../dto/create-event.dto';

@Injectable()
// this should implements interface
//rename events to event
export class EventRepository implements EventRepositoryInterface {
  constructor(private readonly drizzleService: DrizzleService) {}

  async getEventDataByUniqueId(
    data: onboardingUserDTO,
  ): Promise<EventEntity[] | null> {
    try {
      const eventData = await this.drizzleService.db
        .select()
        .from(event)
        .where(eq(event.uniqueId, data.uniqueId));

      return eventData;
    } catch (error) {
      Logger.error('Error fetching events from Db', error);
      return null;
    }
  }

  async postEventData(data: CreateEventEntity): Promise<boolean> {
    try {
      await this.drizzleService.db.insert(event).values(data);
      return true;
    } catch (error) {
      Logger.error('Error posting events to Db', error);
      return false;
    }
  }
}
