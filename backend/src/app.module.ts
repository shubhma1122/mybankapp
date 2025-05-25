import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { LoggerModule } from 'nestjs-pino';
import { AggregatorModule } from './aggregator/aggregator.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CasesModule } from './cases/cases.module';
import { DatabaseModule } from './db/db.module';
import { EventModule } from './event/event.module';
import { RulesModule } from './rules/rules.module';
import { DummyForTestingModule } from './dummy-for-testing/dummy-for-testing.module';
import * as fs from 'fs';
import pino from 'pino';
import multistream from 'pino-multi-stream';
import * as path from 'path';

const logDir = path.join(__dirname, '..', 'logs');
const logFilePath = path.join(logDir, 'debug.log');

// Ensure the directory exists
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir);
}
// if (fs.existsSync(logFilePath)) {
//   fs.unlinkSync(logFilePath);
// }
const streams = [
  {
    level: 'debug',
    stream: pino.transport({
      target: 'pino-pretty',
      options: {
        colorize: true,

        ignore: 'pid,hostname',
      },
    }),
  },

  { level: 'debug', stream: pino.destination({ dest: 'logs/debug.log', sync: false }) },
];

const logger = pino({
  level: 'debug',
  transport: {
    targets: [
      {
        target: 'pino-pretty',
        level: 'debug',
        options: {
          colorize: true,
          translateTime: 'SYS:standard',
          ignore: 'pid,hostname',
        },
      },
      {
        target: 'pino/file',
        level: 'debug',
        options: {
          destination: logFilePath,
          mkdir: true,
          append: true, // if you prefer appending instead of wiping on each run
        },
      },
    ],
  },
});
@Module({
  imports: [
    LoggerModule.forRootAsync({
      useFactory: () => ({
        pinoHttp: {
          logger,
          autoLogging: false,
          // Custom serializers for when you manually log requests
          serializers: {
            req: () => undefined,
            res: () => undefined,
          },
        },
      }),
    }),
    ConfigModule.forRoot({
      isGlobal: true, // Loads .env file and makes variables globally accessible
    }),
    DatabaseModule,
    EventModule,
    AggregatorModule,
    RulesModule,
    CasesModule,
    DummyForTestingModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
