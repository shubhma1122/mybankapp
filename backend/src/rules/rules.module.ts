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

@Module({
  imports: [AuthModule, DatabaseModule, CacheModule.register(), forwardRef(() => CasesModule)],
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
      useFactory: async () => {
        const redis = new Redis({
          host: 'localhost',
          port: 6379,
        });
        redis.on('connect', () => {
          console.log('Redis connected successfully');
        });

        redis.on('error', err => {
          console.error('Redis connection error:', err);
        });

        return redis;
      },
    },
  ],
  exports: [
    'RulesRepositoryInterface',
    RulesService, // Exporting RulesService to be used in other modules
  ],
})
export class RulesModule {}
