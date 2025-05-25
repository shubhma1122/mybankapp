import { AggregateEntity } from './aggregate.entity';

export interface AggregatorRepositoryInterface {
  insertAggregatedData(aggregatedData: AggregateEntity): Promise<void>;
  getAggregatedData(sessionId: string): Promise<AggregateEntity>;
}
