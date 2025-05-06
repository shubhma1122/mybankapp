import { forwardRef, Module } from '@nestjs/common';
import { AggregatorController } from './controller/aggregator.controller';
import { AggregatorService } from './service/aggregator.service';
import { AggregatorRepository } from './infra/aggregator.repository';
import { DatabaseModule } from '../db/db.module';
import { EventModule } from '../event/event.module';
import { socialLinks } from './datacollector/sociallinks';
import { EventData } from './datacollector/eventdata';

@Module({
  imports: [DatabaseModule, forwardRef(() => EventModule)],
  controllers: [AggregatorController],
  providers: [AggregatorService, AggregatorRepository, socialLinks, EventData],
  exports: [AggregatorService, AggregatorRepository],
})
export class AggregatorModule {}
