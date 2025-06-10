import { forwardRef, Module } from '@nestjs/common';
import { RulesController } from './controller/rules.controller';
import { RulesService } from './service/rules.service';
import { AuthModule } from 'src/auth/auth.module';
import { RulesRepository } from './infra/rule.repository';
import { DatabaseModule } from 'src/db/db.module';
import { CasesModule } from '../cases/cases.module';
import Redis from 'ioredis';
import { RulesCacheService } from './service/rulecache.service';
import { CacheModule } from '@nestjs/cache-manager';
import { RulesCacheRepository } from './infra/rulecache.repository';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    AuthModule,
    DatabaseModule,
    ConfigModule.forRoot(),
    CacheModule.register(),
    forwardRef(() => CasesModule),
  ],
  controllers: [RulesController],
  providers: [
    RulesService,
    RulesCacheService,
    RulesCacheRepository,
    {
      provide: 'RulesRepositoryInterface',
      useClass: RulesRepository,
    },
    {
      provide: 'RulesCacheRepositoryInterface',
      useClass: RulesCacheRepository,
    },
    {
      provide: 'REDIS_CLIENT',
      useFactory: async (configService: ConfigService) => {
        const redisHost = configService.get<string>('REDIS_HOST', 'localhost');
        const redisPort = configService.get<number>('REDIS_PORT', 6379);
        const redisPassword = configService.get<string>('REDIS_PASSWORD', '');
        const redisDB = configService.get<number>('REDIS_DB', 0);

        if (!redisHost || !redisPort) {
          throw new Error('Redis configuration is missing required parameters.');
        }

        const redis = new Redis({
          host: redisHost,
          port: redisPort,
          password: redisPassword,
          db: redisDB,
        });

        redis.on('connect', () => {
          console.log('Redis connected successfully');
        });

        redis.on('error', err => {
          console.error('Redis connection error:', err);
        });

        return redis;
      },
      inject: [ConfigService],
    },
  ],
  exports: [
    'RulesRepositoryInterface',
    RulesService, // Exporting RulesService to be used in other modules
  ],
})
export class RulesModule {}
