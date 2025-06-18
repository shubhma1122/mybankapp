import { RuleEntity } from '../domain/entities/rules.entity';

export interface CachedRulesDto {
  rules: RuleEntity[];
  updatedAt: string;
}
