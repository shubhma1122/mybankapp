import { Injectable } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { DrizzleService } from 'src/db/drizzle.service';
import { event } from 'src/db/schema';
import { IEventRepository } from '../domain/events.repository.interface';

@Injectable()
// this should implements interface
//rename events to event
export class EventRepository implements IEventRepository {
    constructor(
        private readonly drizzleService: DrizzleService,
    ){}

    async getEventData(data: any): Promise<any> {
        try {
            const eventData = await this.drizzleService.db
            .select()
            .from(event)
            .where(eq(event.uniqueId, data.uniqueId));
        return eventData;
        } catch (error) {
            throw new Error(`Error fetching event data: ${error.message}`);
        }
    }
}
