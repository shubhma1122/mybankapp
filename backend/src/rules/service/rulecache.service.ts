// rules-cache.service.ts
import { Injectable, Inject, Logger } from '@nestjs/common';
import { Redis } from 'ioredis';
import { RulesRepositoryInterface } from '../domain/interfaces/rules.repository.interface';
import { RuleEntity } from '../domain/entities/rules.entity';
import { RulesCacheRepositoryInterface } from '../domain/interfaces/rulescache.repository.interface';
import { CachedRulesDto } from '../dto/cached.rules.dto';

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

  async getAllRules(tenantId: string): Promise<CachedRulesDto> {
    // 1. Try cache
    let cached: CachedRulesDto | null;
    try {
      cached = await this.rulesCacheRepository.getAllRules(tenantId);
    } catch (err) {
      this.logger.error(`Redis error when getting rules for tenant ${tenantId}: ${err.message}`);
      cached = null;
    }
    if (cached) {
      this.logger.log(`Returning rules from cache for tenant ${tenantId}`);
      return cached;
    }
    // 2. Cache miss or Redis failure: fetch from DB
    let rules: RuleEntity[];
    try {
      rules = (await this.rulesRepository.getAllRulesDetails()) || [];
    } catch (err) {
      this.logger.error(`DB error fetching rules for tenant ${tenantId}: ${err.message}`);
      throw new Error(`Failed to fetch rules from DB for tenant ${tenantId}`);
    }
    const newCacheData: CachedRulesDto = { rules, updatedAt: new Date().toISOString() };
    // 3. Try setting cache, but don’t fail if Redis down
    try {
      await this.rulesCacheRepository.setAllRules(tenantId, newCacheData);
      this.logger.log(`Cached rules for tenant ${tenantId}`);
    } catch (err) {
      this.logger.error(`Failed to set rules cache for tenant ${tenantId}: ${err.message}`);
      // proceed without failing
    }
    // 4. Return the data we have
    return newCacheData;
  }

  // 🔧 Set/Update the cache when rules are updated
  async setAllRules(tenantId: string, data: CachedRulesDto): Promise<void> {
    try {
      // If you want to enforce updatedAt as now, you could override data.updatedAt here.
      await this.rulesCacheRepository.setAllRules(tenantId, data);
      this.logger.log(`Rules cache updated for tenant ${tenantId}.`);
    } catch (error) {
      this.logger.error(
        `Error updating rules cache manually for tenant ${tenantId}: ${error.message}`,
      );
      throw new Error(`Failed to update cache manually for tenant ${tenantId}: ${error.message}`);
    }
  }

  // private async invalidateCache(): Promise<void> {
  //   await this.redisClient.del(this.CACHE_KEY);
  //   this.logger.log('Cache invalidated');
  // }
}
