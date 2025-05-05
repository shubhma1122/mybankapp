import { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import { event } from '../../db/schema';

export type event = InferSelectModel<typeof event>;
export type NewEvent = InferInsertModel<typeof event>;