import { CachedRulesDto } from 'src/rules/dto/cached.rules.dto';
import { RuleEntity } from '../entities/rules.entity';

export interface RulesCacheRepositoryInterface {
  getAllRules(tenantId: string): Promise<CachedRulesDto | null>;

  setAllRules(tenantId: string, data: CachedRulesDto): Promise<void>;
}
