import { Injectable, Logger } from '@nestjs/common';
import { DrizzleService } from '../../db/drizzle.service';
import { webDataAggregation } from '../../db/schema';
import { AggregatorRepositoryInterface } from '../domain/aggregator.repository.interface';
import { AggregateEntity, AggregateInsertEntity } from '../domain/aggregate.entity';
import { and, eq } from 'drizzle-orm';
import { InjectPinoLogger } from 'nestjs-pino';

@Injectable()
export class AggregatorRepository implements AggregatorRepositoryInterface {
  constructor(
    private readonly drizzleService: DrizzleService,
    @InjectPinoLogger(AggregatorRepository.name) private readonly logger: Logger,
  ) {}

  async insertAggregatedData(aggregatedData: AggregateInsertEntity): Promise<void> {
    try {
      this.logger.debug('Inserting Aggregation Data in DB');
      await this.drizzleService.db.insert(webDataAggregation).values(aggregatedData);
      this.logger.debug('Successfully uploaded aggreagtion data');
    } catch (error) {
      this.logger.error('Error inserting Aggregated Data in Db', error);
      throw new Error('Error while inserting aggregation data in db', error);
    }
  }

  async getAggregatedData(
    sessionId: string,
    visitorId: string,
    uniqueId: string,
  ): Promise<AggregateEntity> {
    try {
      this.logger.debug('Getting Aggregated Data from DB');
      const result = await this.drizzleService.db
        .select()
        .from(webDataAggregation)
        .where(
          and(
            eq(webDataAggregation.sessionId, sessionId),
            eq(webDataAggregation.visitorId, visitorId),
            eq(webDataAggregation.uniqueId, uniqueId),
          ),
        );

      const aggregatedData: AggregateEntity = result[0];
      this.logger.debug('Successfully retrieved aggregated data from db');

      return aggregatedData || null;
    } catch (error) {
      this.logger.error('Error while getting aggregated data from db', error);
      throw new Error('Error while getting aggregated Data', error);
    }
  }
}
