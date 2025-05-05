import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EventModule } from './event/event.module';
import { AggregatorModule } from './aggregator/aggregator.module';
import { RulesModule } from './rules/rules.module';
import { CasesModule } from './cases/cases.module';
import { DatabaseModule } from './db/db.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Loads .env file and makes variables globally accessible
    }),
    DatabaseModule,
    EventModule,
    AggregatorModule,
    RulesModule,
    CasesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
