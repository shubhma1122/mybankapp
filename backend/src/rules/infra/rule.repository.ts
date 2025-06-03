import { DrizzleService } from 'src/db/drizzle.service';
import { allRules, tenant } from 'src/db/schema';
import { AddRuleEntity, RuleEntity } from '../domain/entities/rules.entity';
import { Injectable } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { UpdateRuleDto } from '../dto/updaterule.dto';
import { RulesRepositoryInterface } from '../domain/interfaces/rules.repository.interface';
import { addRuleDto } from '../dto/addrule.dto';

@Injectable()
export class RulesRepository implements RulesRepositoryInterface {
  constructor(private readonly drizzleService: DrizzleService) {}
  async getAllRulesDetails(): Promise<RuleEntity[] | null> {
    try {
      let rules = await this.drizzleService.db.select().from(allRules);
      return rules;
    } catch (error) {
      return null;
    }
  }

  async getRules(): Promise<RuleEntity[]> {
    try {
      const rules = await this.drizzleService.db.select().from(allRules).orderBy(allRules.id);
      return rules;
    } catch (error) {
      console.error('Error while fetching rules from DB', error);
      throw error;
    }
  }
  // getUpdatedTime
  async getUpdatedTime(): Promise<Date> {
    try {
      const tenantInfo = await this.drizzleService.db.select().from(tenant);
      const result = tenantInfo[0]?.ruleUpdationTime;
      if (!result) {
        throw new Error('No ruleUpdationTime found in tenant table');
      }

      return result;
    } catch (error) {
      console.error('Error while fetching rules from DB', error);
      throw error;
    }
  }

  // setupdatetime
  async setUpdatedTime(): Promise<void> {
    try {
      const now = new Date();
      console.log('setUpdatedTime', now);
      await this.drizzleService.db
        .update(tenant)
        .set({ ruleUpdationTime: now })
        .where(eq(tenant.id, 1)); // use number, not string
      console.log('updaTE DONE IN DB');
    } catch (error) {
      console.error('Error while updating ruleUpdationTime in DB:', error);
      throw error;
    }
  }

  async getBlockerRules(): Promise<RuleEntity[]> {
    try {
      return await this.drizzleService.db
        .select()
        .from(allRules)
        .where(eq(allRules.blocker, true))
        .orderBy(allRules.id);
    } catch (error) {
      console.error('Error while fetching blocker rules from Db', error);
      throw error;
    }
  }
  async getRuleById(RuleId: number): Promise<RuleEntity | null> {
    try {
      const ruleDetails = await this.drizzleService.db
        .select()
        .from(allRules)
        .where(eq(allRules.id, RuleId));
      return ruleDetails[0];
    } catch (error) {
      console.error('Error while fetching rule details from DB', error);
      throw error;
    }
  }

  async updateRule(updateDto: UpdateRuleDto): Promise<void> {
    try {
      await this.drizzleService.db
        .update(allRules)
        .set(updateDto)
        .where(eq(allRules.id, updateDto.id))
        .execute();
    } catch (error) {
      console.error('Error while updating rule in DB', error);
      throw error;
    }
  }

  async addRule(addRule: AddRuleEntity): Promise<void | null> {
    try {
      await this.drizzleService.db.insert(allRules).values(addRule);
    } catch (error) {
      throw new Error('Error while adding rule in DB', error);
    }
  }

  async deleteRule(id: string): Promise<void | null> {
    try {
      let ruleId = Number(id);
      await this.drizzleService.db.delete(allRules).where(eq(allRules.id, ruleId!)).execute();
    } catch (error) {
      console.error('Error while deleting rule from DB', error);
      return null;
    }
  }
}
