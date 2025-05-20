import { UpdateRuleDto } from '../../dto/updaterule.dto';
import { RuleEntity } from '../entities/rules.entity';

export interface RulesRepositoryInterface {
  getRules(): Promise<RuleEntity[]>;
  getBlockerRules(): Promise<RuleEntity[]>;
  updateRule(updateDto: UpdateRuleDto): Promise<void>;
}
