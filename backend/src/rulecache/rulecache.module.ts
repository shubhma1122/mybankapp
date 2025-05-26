import { forwardRef, Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';

import { RedisProvider } from './provider/rulecache.provider';
import { RulesCacheService } from './service/rulecache.service';
import { RulesModule } from '../rules/rules.module';

@Module({
  imports: [CacheModule.register(), forwardRef(() => RulesModule)],
  providers: [RedisProvider, RulesCacheService],
  exports: [RulesCacheService],
})
export class RuleCacheModule {}
