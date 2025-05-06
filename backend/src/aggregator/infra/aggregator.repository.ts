import { Injectable, Logger } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { DrizzleService } from '../../db/drizzle.service';
import { event, webDataAggregation } from '../../db/schema';
import { AggregatorRepositoryInterface } from '../domain/aggregator.repository.interface';
import { AggregateEntity } from '../domain/aggregate.entity';

@Injectable()
export class AggregatorRepository implements AggregatorRepositoryInterface {
  constructor(private readonly drizzleService: DrizzleService) {}
  async insertAggregatedData(aggregatedData: AggregateEntity): Promise<void> {
    try {
      await this.drizzleService.db
        .insert(webDataAggregation)
        .values(aggregatedData);
    } catch (error) {
      Logger.error('Error inserting Aggregated Data in Db', error);
    }
  }
}
