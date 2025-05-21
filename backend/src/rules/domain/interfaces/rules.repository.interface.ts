import { UpdateRuleDto } from '../../dto/updaterule.dto';
import { RuleEntity } from '../entities/rules.entity';

export interface RulesRepositoryInterface {
  getRules(): Promise<RuleEntity[]>;
  getBlockerRules(): Promise<RuleEntity[]>;
  getRuleById(RuleId: number): Promise<RuleEntity | null>;
  updateRule(updateDto: UpdateRuleDto): Promise<void>;
  getAllRulesDetails(): Promise<RuleEntity[] | null>;
}
