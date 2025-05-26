import { RuleEntity } from '../../../rules/domain/entities/rules.entity';

export interface RuleCacheRepositoryInterface {
  getAllRules(): Promise<{ rules: RuleEntity[]; updatedAt: string }>;
}
