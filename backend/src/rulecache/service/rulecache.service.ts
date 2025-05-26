// rules-cache.service.ts
import { Injectable, Inject, Logger } from '@nestjs/common';
import { Redis } from 'ioredis';
import { RulesRepositoryInterface } from '../../rules/domain/interfaces/rules.repository.interface';
import { RuleEntity } from '../../rules/domain/entities/rules.entity';
import { addRuleDto } from '../../rules/dto/addrule.dto';
import { UpdateRuleDto } from '../../rules/dto/updaterule.dto';

@Injectable()
export class RulesCacheService {
  private readonly logger = new Logger(RulesCacheService.name);
  private readonly CACHE_KEY = 'rules:all';
  // private readonly CACHE_TTL = 300; // 5 minutes

  constructor(
    @Inject('REDIS_CLIENT') private readonly redisClient: Redis,
    @Inject('RulesRepositoryInterface')
    private readonly rulesRepository: RulesRepositoryInterface,
  ) {}

  async getAllRules(): Promise<RuleEntity[]> {
    const cached = await this.redisClient.get(this.CACHE_KEY);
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

    await this.redisClient.set(this.CACHE_KEY, JSON.stringify(cacheData));
    return rules;
  }

  private async invalidateCache(): Promise<void> {
    await this.redisClient.del(this.CACHE_KEY);
    this.logger.log('Cache invalidated');
  }

  async addRule(dto: addRuleDto): Promise<void> {
    await this.rulesRepository.addRule({
      name: dto.name,
      description: dto.description,
      category: dto.category,
      rulesJson: dto.ruleJson,
    });
    await this.invalidateCache();
  }

  async updateRules(dtos: UpdateRuleDto[]): Promise<void> {
    for (const dto of dtos) {
      await this.rulesRepository.updateRule(dto);
    }
    await this.invalidateCache();
  }

  async deleteRule(id: string): Promise<void> {
    await this.rulesRepository.deleteRule(id);
    await this.invalidateCache();
  }
}
