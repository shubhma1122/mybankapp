import { Injectable, Logger } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { DrizzleService } from 'backend/src/db/drizzle.service';
import { event } from 'backend/src/db/schema';
import { IEventRepository } from '../domain/events.repository.interface';
import { eventEntity } from '../domain/events.entity';

@Injectable()
// this should implements interface
//rename events to event
export class EventRepository implements IEventRepository {
  constructor(private readonly drizzleService: DrizzleService) {}

  async getEventDataByUniqueId(data: any): Promise<eventEntity | null> {
    try {
      const eventData = await this.drizzleService.db
        .select()
        .from(event)
        .where(eq(event.uniqueId, data.uniqueId));
      return eventData[0];
    } catch (error) {
      Logger.error('Error fetching events from Db', error);
      return null;
    }
  }
}
