import { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import { event } from '../../db/schema';

export type EventEntity = InferSelectModel<typeof event>;
export type CreateEventEntity = InferInsertModel<typeof event>;
