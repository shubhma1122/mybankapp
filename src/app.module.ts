import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EventsModule } from './events/events.module';
import { AggregatorModule } from './aggregator/aggregator.module';
import { RulesModule } from './rules/rules.module';
import { CasesModule } from './cases/cases.module';

@Module({
  imports: [EventsModule, AggregatorModule, RulesModule, CasesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
