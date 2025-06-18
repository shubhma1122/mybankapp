import { RuleEntity } from '../domain/entities/rules.entity';
import { Inject, Injectable, Logger } from '@nestjs/common';
import Redis from 'ioredis';
import { RulesCacheRepositoryInterface } from '../domain/interfaces/rulescache.repository.interface';
import { RulesCacheService } from '../service/rulecache.service';
import { CachedRulesDto } from '../dto/cached.rules.dto';
@Injectable()
export class RulesCacheRepository implements RulesCacheRepositoryInterface {
  private readonly logger = new Logger(RulesCacheService.name);
  constructor(@Inject('REDIS_CLIENT') private readonly redisClient: Redis) {}
  async setAllRules(tenantId: string, data: CachedRulesDto): Promise<void> {
    let key: string = `rules:${tenantId}:all`;
    try {
      await this.redisClient.set(key, JSON.stringify(data));
      this.logger.log(`Rules cache SET for tenant ${tenantId}`);
    } catch (error) {
      this.logger.error(
        `Failed to set rules cache for tenant ${tenantId}: ${error.message}`,
        error,
      );
      throw new Error(`Failed to set rules cache for tenant ${tenantId}: ${error.message}`);
    }
  }
  async getAllRules(tenantId: string): Promise<CachedRulesDto | null> {
    const key = `rules:${tenantId}:all`;
    let cacheData: string | null;
    try {
      cacheData = await this.redisClient.get(key);
    } catch (error) {
      this.logger.error(`Redis GET error for tenant ${tenantId}: ${error.message}`, error);
      throw new Error(`Error fetching rules from Redis for tenant ${tenantId}: ${error.message}`);
    }
    if (!cacheData) {
      // cache miss: return null so service can fetch from DB
      return null;
    }
    try {
      const parsed = JSON.parse(cacheData);
      // Validate shape
      if (!parsed || !Array.isArray(parsed.rules) || typeof parsed.updatedAt !== 'string') {
        // Malformed shape: delete and treat as miss
        this.logger.warn(`Malformed cache data for tenant ${tenantId}, deleting key`);
        await this.redisClient.del(key);
        return null;
      }
      parsed.rules.sort((a: RuleEntity, b: RuleEntity) => a.id - b.id);
      return parsed;
    } catch (error) {
      this.logger.warn(
        `Error parsing cache JSON for tenant ${tenantId}: ${error.message}. Deleting key.`,
      );
      try {
        await this.redisClient.del(key);
      } catch (delErr) {
        this.logger.error(
          `Failed to delete malformed cache key for tenant ${tenantId}: ${delErr.message}`,
          delErr,
        );
      }
      return null;
    }
  }
}
