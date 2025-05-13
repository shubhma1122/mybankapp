import { Inject, Injectable } from '@nestjs/common';
import { RulesRepositoryInterface } from './domain/rules.repository.interface';
import { UpdateRuleDto } from './dto/updaterule.dto';
import { RuleEntity } from './domain/rules.entity';

@Injectable()
export class RulesService {
  constructor(
    @Inject('RulesRepositoryInterface')
    private readonly rulesRepository: RulesRepositoryInterface,
  ) {}
  async getRules(): Promise<RuleEntity[]> {
    try {
      return await this.rulesRepository.getRules();
    } catch (error) {
      console.error('RulesService.getRules failed:', error);
      throw error; // Let controller decide how to respond
    }
  }

  async updateRules(updateDtos: UpdateRuleDto[]): Promise<void> {
    try {
      // Loop through each rule and update it
      console.log(updateDtos);
      for (const updateDto of updateDtos) {
        await this.rulesRepository.updateRule(updateDto);
      }
    } catch (error) {
      console.error('Error in service while updating rules', error);
      throw error;
    }
  }
}
