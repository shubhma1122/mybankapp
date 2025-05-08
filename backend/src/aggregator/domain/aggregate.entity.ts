import { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import { webDataAggregation } from '../../db/schema';

export type AggregateEntity = InferSelectModel<typeof webDataAggregation>;
export type AggregateInsertEntity = InferInsertModel<typeof webDataAggregation>;
