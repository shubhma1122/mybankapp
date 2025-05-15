import { Injectable, Logger } from '@nestjs/common';
import { eq, and } from 'drizzle-orm';
import { DrizzleService } from '../../db/drizzle.service';
import { event } from '../../db/schema';
import { EventRepositoryInterface } from '../domain/events.repository.interface';
import { CreateEventEntity, EventEntity } from '../domain/events.entity';
import { OnboardingUserDto } from 'src/aggregator/dto/onboardinguser.dto';

@Injectable()
// this should implements interface
//rename events to event
export class EventRepository implements EventRepositoryInterface {
  constructor(private readonly drizzleService: DrizzleService) {}

  async getEventData(
    onboardingUser: OnboardingUserDto,
  ): Promise<EventEntity[] | null> {
    try {
      const eventData = await this.drizzleService.db
        .select()
        .from(event)
        .where(
          and(
            eq(event.uniqueId, onboardingUser.uniqueId),
            eq(event.visitorId, onboardingUser.visitorId),
            eq(event.sessionId, onboardingUser.sessionId),
          ),
        );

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
