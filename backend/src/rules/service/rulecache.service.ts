// rules-cache.service.ts
import { Injectable, Inject, Logger } from '@nestjs/common';
import { Redis } from 'ioredis';
import { RulesRepositoryInterface } from '../domain/interfaces/rules.repository.interface';
import { RuleEntity } from '../domain/entities/rules.entity';
import { RulesCacheRepositoryInterface } from '../domain/interfaces/rulescache.repository.interface';

@Injectable()
export class RulesCacheService {
  private readonly logger = new Logger(RulesCacheService.name);
  // private readonly CACHE_KEY = 'rules:all';
  // private readonly CACHE_TTL = 300; // 5 minutes

  constructor(
    @Inject('REDIS_CLIENT') private readonly redisClient: Redis,
    @Inject('RulesRepositoryInterface')
    private readonly rulesRepository: RulesRepositoryInterface,
    @Inject('RulesCacheRepositoryInterface')
    private readonly rulesCacheRepository: RulesCacheRepositoryInterface,
    // private readonly rulecas: Ryls,
  ) {}

  async getAllRules(tenantId: string): Promise<{
    rules: RuleEntity[];
    updatedAt: string;
  }> {
    try {
      const cached = await this.rulesCacheRepository.getAllRules(tenantId);

      if (cached) {
        this.logger.log('Returning rules from cache');
        return cached;
      }

      this.logger.log('Cache miss. Fetching from DB');
      const rules = (await this.rulesRepository.getAllRulesDetails()) || [];
      this.logger.log('rule fetch successsfully adding in cache');
      const cacheData = {
        rules,
        updatedAt: new Date().toISOString(), // ISO timestamp
      };

      // await this.redisClient.set(cacheKey, JSON.stringify(cacheData));
      await this.rulesCacheRepository.setAllRules(tenantId, cacheData);
      const Updatedcached = await this.rulesCacheRepository.getAllRules(tenantId);
      return Updatedcached;
    } catch (error) {
      this.logger.error('getting error in cache');
      // return null;
      throw new error('error');
    }
  }

  // 🔧 Set/Update the cache when rules are updated
  async setAllRules(
    tenantId: string,
    rules: {
      rules: RuleEntity[];
      updatedAt: string;
    },
  ): Promise<void> {
    try {
      // const cacheData = {
      //   rules,
      //   updatedAt: new Date().toISOString(),
      // };

      await this.rulesCacheRepository.setAllRules(tenantId, rules);
      this.logger.log('Rules cache updated.');
    } catch (error) {
      this.logger.error('Error updating rules cache manually:', error);
      throw new Error('Failed to update cache manually');
    }
  }

  // private async invalidateCache(): Promise<void> {
  //   await this.redisClient.del(this.CACHE_KEY);
  //   this.logger.log('Cache invalidated');
  // }
}
