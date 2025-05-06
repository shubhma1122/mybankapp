import { forwardRef, Module } from '@nestjs/common';
import { EventController } from './controller/event.controller';
import { EventService } from './service/event.service';
import { DatabaseModule } from '../db/db.module';
import { AggregatorModule } from '../aggregator/aggregator.module';
import { EventRepository } from './infra/event.repository';
import { IEventRepository } from './domain/events.repository.interface';

@Module({
  imports: [DatabaseModule, forwardRef(() => AggregatorModule)],
  controllers: [EventController],
  providers: [
    EventService,
    EventRepository,
    {
      provide: 'IEventsRepository',
      useClass: EventRepository,
    },
  ],

  exports: ['IEventsRepository', EventRepository],
})
export class EventModule {}
