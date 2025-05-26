// rules-cache.service.ts
import { Injectable, Inject, Logger } from '@nestjs/common';
import { Redis } from 'ioredis';
import { RulesRepositoryInterface } from '../../rules/domain/interfaces/rules.repository.interface';
import { RuleEntity } from '../../rules/domain/entities/rules.entity';

@Injectable()
export class RulesCacheService {
  private readonly logger = new Logger(RulesCacheService.name);
  // private readonly CACHE_KEY = 'rules:all';
  private getCacheKey(tenantId: string): string {
    return `rules:${tenantId}:all`;
  }

  // private readonly CACHE_TTL = 300; // 5 minutes

  constructor(
    @Inject('REDIS_CLIENT') private readonly redisClient: Redis,
    @Inject('RulesRepositoryInterface')
    private readonly rulesRepository: RulesRepositoryInterface,
  ) {}

  async getAllRules(): Promise<{
    rules: RuleEntity[];
    updatedAt: string;
  }> {
    const cacheKey = this.getCacheKey('1');
    const cached = await this.redisClient.get(cacheKey);
    // const cached = await this.redisClient.get(this.CACHE_KEY);
    if (cached) {
      this.logger.log('Returning rules from cache');
      return JSON.parse(cached);
      // const parsed = JSON.parse(cached);
      // return Array.isArray(parsed) ? parsed : [];
    }

    this.logger.log('Cache miss. Fetching from DB');
    const rules = (await this.rulesRepository.getAllRulesDetails()) || [];
    this.logger.log('rule fetch successsfully adding in cache');
    // await this.redisClient.set(this.CACHE_KEY, JSON.stringify(rules), 'EX', this.CACHE_TTL);
    //wtite code here
    const cacheData = {
      rules,
      updatedAt: new Date().toISOString(), // ISO timestamp
    };

    await this.redisClient.set(cacheKey, JSON.stringify(cacheData));
    return cacheData;
  }

  // private async invalidateCache(): Promise<void> {
  //   await this.redisClient.del(this.CACHE_KEY);
  //   this.logger.log('Cache invalidated');
  // }
}
