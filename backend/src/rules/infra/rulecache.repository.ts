import { RuleEntity } from '../domain/entities/rules.entity';
import { Inject, Injectable } from '@nestjs/common';
import Redis from 'ioredis';
import { RulesCacheRepositoryInterface } from '../domain/interfaces/rulescache.repository.interface';
@Injectable()
export class RulesCacheRepository implements RulesCacheRepositoryInterface {
  constructor(@Inject('REDIS_CLIENT') private readonly redisClient: Redis) {}
  async setAllRules(
    tenantId: string,
    data: { rules: RuleEntity[]; updatedAt: string },
  ): Promise<void> {
    try {
      let key: string = `rules:${tenantId}:all`;
      await this.redisClient.set(key, JSON.stringify(data));
    } catch (error) {
      throw new Error('Method not implemented.');
    }
  }
  async getAllRules(tenantId: string): Promise<{ rules: RuleEntity[]; updatedAt: string }> {
    try {
      const key: string = `rules:${tenantId}:all`;
      const cacheData: any = await this.redisClient.get(key);

      if (!cacheData) {
        throw new Error('Rules not found in cache');
      }

      const parsed = JSON.parse(cacheData);
      parsed.rules.sort((a: RuleEntity, b: RuleEntity) => a.id - b.id); // sort by id ascending

      return parsed;
    } catch (error) {
      throw new Error(`Error fetching rules from cache: ${error.message}`);
    }
  }
}
