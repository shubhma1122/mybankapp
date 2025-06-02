import { Injectable, Logger } from '@nestjs/common';
import { eq, and } from 'drizzle-orm';
import { DrizzleService } from '../../db/drizzle.service';
import { event } from '../../db/schema';
import { EventRepositoryInterface } from '../domain/events.repository.interface';
import { CreateEventEntity, EventEntity } from '../domain/events.entity';
import { OnboardingUserDto } from 'src/aggregator/dto/onboardinguser.dto';
import { InjectPinoLogger } from 'nestjs-pino';

@Injectable()
// this should implements interface
//rename events to event
export class EventRepository implements EventRepositoryInterface {
  constructor(
    private readonly drizzleService: DrizzleService,
    @InjectPinoLogger(EventRepository.name) private readonly logger: Logger,
  ) {}

  async getEventData(onboardingUser: OnboardingUserDto): Promise<EventEntity[] | null> {
    try {
      this.logger.debug('Getting Event Data from Event Table');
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
      this.logger.debug('Successfully retrieved event data');
      return eventData;
    } catch (error) {
      this.logger.error(error, 'Error fetching events from Db');
      return null;
    }
  }

  async postEventData(data: CreateEventEntity): Promise<boolean> {
    try {
      this.logger.debug('Inserting EventData in db');
      await this.drizzleService.db.insert(event).values(data);
      this.logger.debug('Successfully inserted event data');
      return true;
    } catch (error) {
      this.logger.error(error, 'Error posting events to Db');
      return false;
    }
  }
}
