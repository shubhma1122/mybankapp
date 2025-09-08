import { forwardRef, Module } from '@nestjs/common';
import { AggregatorController } from './controller/aggregator.controller';
import { AggregatorService } from './service/aggregator.service';
import { AggregatorRepository } from './infra/aggregator.repository';
import { DatabaseModule } from '../db/db.module';
import { EventModule } from '../event/event.module';
import { SocialLinksCollector } from './datacollector/sociallinksollector';
import { EventDataCollector } from './datacollector/eventdatacollector';
import { DataCollectorInterface } from './domain/datacollector.interface';
import { RulesModule } from 'src/rules/rules.module';
import { CasesModule } from 'src/cases/cases.module';
import { EfrEnricher } from './enricher/efrenricher';

//Change injection to useFactory
@Module({
  imports: [DatabaseModule, forwardRef(() => EventModule), RulesModule , forwardRef(() => CasesModule)],
  controllers: [AggregatorController],
  providers: [
    AggregatorService,
    AggregatorRepository,
    SocialLinksCollector,
    EventDataCollector,
    EfrEnricher,
    {
      provide: 'Collectors',
      useFactory: (...collectors: DataCollectorInterface[]) => collectors,
      inject: [SocialLinksCollector, EventDataCollector],
    },
    {
      provide: 'AGGREGATOR_REPOSITORY',
      useClass: AggregatorRepository,
    },
  ],
  exports: [AggregatorService],
})
export class AggregatorModule {}
