import { forwardRef, Module } from '@nestjs/common';
import { EventController } from './controller/event.controller';
import { EventService } from './service/event.service';
import { DatabaseModule } from 'backend/src/db/db.module';
import { AggregatorModule } from 'backend/src/aggregator/aggregator.module';
import { EventRepository } from './infra/event.repository';
import { IEventRepository } from './domain/events.repository.interface';

@Module({
  imports: [DatabaseModule, forwardRef(() => AggregatorModule)],
  controllers: [EventController],
  providers: [EventService, EventRepository,
      {
        provide: 'IEventsRepository',
        useClass: EventRepository,
      },
    ],
  
  exports: [ 'IEventsRepository', EventRepository],
})
export class EventModule {}
