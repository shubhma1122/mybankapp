import { Controller, Get, Patch, Body, InternalServerErrorException } from '@nestjs/common';
import { RulesService } from '../service/rules.service';
import { UpdateRuleDto } from '../dto/updaterule.dto';
import { RuleEntity } from '../domain/entities/rules.entity';

@Controller('api/v1')
export class RulesController {
  constructor(private readonly rulesService: RulesService) {}
  @Get('/rule_configuration')
  async handleGetRules(): Promise<RuleEntity[]> {
    try {
      const rules = await this.rulesService.getAllRulesDetails();
      if (rules) {
        return rules;
      }
      throw new InternalServerErrorException('Error fetching rules');
    } catch (error) {
      console.error('Failed to fetch rules:', error);
      throw new InternalServerErrorException('Unable to retrieve rules at this time.');
    }
  }

  @Patch('/updaterules/rule_configuration')
  async handleUpdateRules(@Body() updateDto: UpdateRuleDto[]): Promise<void> {
    return this.rulesService.updateRules(updateDto);
  }
}
