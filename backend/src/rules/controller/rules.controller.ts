import {
  Controller,
  Get,
  Patch,
  Body,
  InternalServerErrorException,
  Put,
  Delete,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { RulesService } from '../service/rules.service';
import { UpdateRuleDto } from '../dto/updaterule.dto';
import { RuleEntity } from '../domain/entities/rules.entity';
import { addRuleDto } from '../dto/addrule.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guards/role.guard';

@Controller('api/v1')
@UseGuards(JwtAuthGuard)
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
  @UseGuards(RolesGuard)
  @Patch('/updaterules/rule_configuration')
  async handleUpdateRules(@Body() updateDto: UpdateRuleDto[]): Promise<void> {
    try {
      await this.rulesService.updateRules(updateDto);
    } catch (error) {
      throw new InternalServerErrorException('Unable to update rules at this time.');
    }
  }
  @Patch('/updaterules/rule_configuration/v2')
  async handleUpdateRules2(@Body() updateDto: UpdateRuleDto[]): Promise<void> {
    try {
      await this.rulesService.updateRules(updateDto);
    } catch (error) {
      throw new InternalServerErrorException('Unable to update rules at this time.');
    }
  }
  @UseGuards(RolesGuard)
  @Post('/rule_configuration/addrule')
  async addRule(@Body() addRuleDto: addRuleDto): Promise<void | null> {
    try {
      console.log(addRuleDto);
      let rule = this.rulesService.addRule(addRuleDto);
      if (!rule) {
        return null;
      }
      return;
    } catch (error) {
      console.error('Failed to add rule:', error);
      throw new InternalServerErrorException('Unable to add rule at this time.');
    }
  }
  @UseGuards(RolesGuard)
  @Delete('/rule_configuration/ruleid/:id')
  async deleteRule(@Param('id') id: string): Promise<void | null> {
    try {
      return this.rulesService.deleteRule(id);
    } catch (error) {
      console.log('failed to delete rule');
      throw new InternalServerErrorException('Unable to delete rule at this time.');
    }
  }
}
