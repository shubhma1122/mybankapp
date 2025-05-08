import { forwardRef, Module } from '@nestjs/common';
import { AggregatorController } from './controller/aggregator.controller';
import { AggregatorService } from './service/aggregator.service';
import { AggregatorRepository } from './infra/aggregator.repository';
import { DatabaseModule } from '../db/db.module';
import { EventModule } from '../event/event.module';
import { socialLinks } from './datacollector/sociallinks';
import { EventData } from './datacollector/eventdata';
import { Category1 } from './datamapper/category1';
import { BargadSDK } from './datamapper/bargadsdk';

@Module({
  imports: [DatabaseModule, forwardRef(() => EventModule)],
  controllers: [AggregatorController],
  providers: [
    AggregatorService,
    AggregatorRepository,
    socialLinks,
    EventData,
    Category1,
    BargadSDK,
  ],
  exports: [AggregatorService, AggregatorRepository],
})
export class AggregatorModule {}
