import { RuleEntity } from '../entities/rules.entity';

export interface RulesCacheRepositoryInterface {
  getAllRules(tenantId: string): Promise<{
    rules: RuleEntity[];
    updatedAt: string;
  }>;

  setAllRules(tenantId: string, data: { rules: RuleEntity[]; updatedAt: string }): Promise<void>;
}
