import { CreateEventEntity, EventEntity } from './events.entity';

export interface EventRepositoryInterface {
  getEventDataByUniqueId(data: any): Promise<EventEntity[] | null>;
  postEventData(data: CreateEventEntity): Promise<boolean>;
}
