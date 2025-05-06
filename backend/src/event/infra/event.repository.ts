import { Injectable, Logger } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { DrizzleService } from '../../db/drizzle.service';
import { event } from '../../db/schema';
import { EventRepositoryInterface } from '../domain/events.repository.interface';
import { EventEntity } from '../domain/events.entity';
import { onboardingUserDTO } from 'src/aggregator/dto/onboardinguser.dto';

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
}
