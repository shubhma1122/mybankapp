import { addRuleDto } from 'src/rules/dto/addrule.dto';
import { UpdateRuleDto } from '../../dto/updaterule.dto';
import { AddRuleEntity, RuleEntity } from '../entities/rules.entity';

export interface RulesRepositoryInterface {
  getRules(): Promise<RuleEntity[]>;
  getUpdatedTime(): Promise<Date>;
  setUpdatedTime(): Promise<void>;
  getBlockerRules(): Promise<RuleEntity[]>;
  getRuleById(RuleId: number): Promise<RuleEntity | null>;
  updateRule(updateDto: UpdateRuleDto): Promise<void>;
  getAllRulesDetails(): Promise<RuleEntity[] | null>;
  // addRule(addRule: AddRuleEntity): Promise<void | null>;
  addRuleReturningId(rule: AddRuleEntity): Promise<number>;
  updateRuleJson(id: number, rule: any[]): Promise<void>;
  deleteRule(id: string): Promise<void | null>;
}
