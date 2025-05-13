import { UpdateRuleDto } from '../dto/updaterule.dto';
import { RuleEntity } from './rules.entity';

export interface RulesRepositoryInterface {
  getRules(): Promise<RuleEntity[]>;
  updateRule(updateDto: UpdateRuleDto): Promise<void>;
}
