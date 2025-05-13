import { forwardRef, Module } from '@nestjs/common';
import { AggregatorController } from './controller/aggregator.controller';
import { AggregatorService } from './service/aggregator.service';
import { AggregatorRepository } from './infra/aggregator.repository';
import { DatabaseModule } from '../db/db.module';
import { EventModule } from '../event/event.module';
import { SocialLinksCollector } from './datacollector/sociallinksollector';
import { EventDataCollector } from './datacollector/eventdatacollector';
import { DataCollectorInterface } from './datacollector/datacollector.interface';

//Change injection to useFactory
@Module({
  imports: [DatabaseModule, forwardRef(() => EventModule)],
  controllers: [AggregatorController],
  providers: [
    AggregatorService,
    AggregatorRepository,
    SocialLinksCollector,
    EventDataCollector,
    {
      provide: 'Collectors',
      useFactory: (...collectors: DataCollectorInterface[]) => collectors,
      inject: [SocialLinksCollector, EventDataCollector],
    },
  ],
  exports: [AggregatorService, AggregatorRepository],
})
export class AggregatorModule {}
