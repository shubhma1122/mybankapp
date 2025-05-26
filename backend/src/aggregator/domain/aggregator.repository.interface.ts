import { AggregateEntity } from './aggregate.entity';

export interface AggregatorRepositoryInterface {
  insertAggregatedData(aggregatedData: AggregateEntity): Promise<void>;
  getAggregatedData(
    sessionId: string,
    visitorId: string,
    uniqueId: string,
  ): Promise<AggregateEntity>;
}
