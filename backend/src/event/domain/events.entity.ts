import { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import { event } from '../../db/schema';

export type eventEntity = InferSelectModel<typeof event>;
