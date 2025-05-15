import { DrizzleService } from 'src/db/drizzle.service';
import { and, eq } from 'drizzle-orm';
import { caseTable } from 'src/db/schema';
import { CaseEntity } from '../domain/entities/case.entity';
import { Injectable } from '@nestjs/common';
import { CaseQueryDto } from '../dto/casequery.dto';
import { CaseRepositoryInterface } from '../domain/interfaces/case.repository.interface';

@Injectable()
export class CaseRepository implements CaseRepositoryInterface {
  constructor(private readonly drizzleService: DrizzleService) {}

  async getAllCases(): Promise<CaseEntity[]> {
    try {
      console.log('bhai', this.drizzleService);
      const casesList = await this.drizzleService.db.select().from(caseTable).orderBy(caseTable.id);

      return casesList;
    } catch (error) {
      console.error('Error fetching cases from DB:', error);
      throw error;
    }
  }

  async getPriorityCases(query: CaseQueryDto): Promise<CaseEntity[]> {
    const { priority } = query;
    try {
      const casesList = await this.drizzleService.db
        .select()
        .from(caseTable)
        .where(eq(caseTable.risk_category, priority!))
        .orderBy(caseTable.id);

      return casesList;
    } catch (error) {
      console.error('Error fetching priority cases from DB:', error);
      throw error;
    }
  }

  async getStatusCases(query: CaseQueryDto): Promise<CaseEntity[]> {
    const { status } = query;
    try {
      const casesList = await this.drizzleService.db
        .select()
        .from(caseTable)
        .where(eq(caseTable.status, status!))
        .orderBy(caseTable.id);

      return casesList;
    } catch (error) {
      console.error('Error fetching status cases from DB:', error);
      throw error;
    }
  }

  async getPriorityStausCases(query: CaseQueryDto): Promise<CaseEntity[]> {
    const { priority, status } = query;
    console.log(priority, status);
    try {
      const casesList = await this.drizzleService.db
        .select()
        .from(caseTable)
        .where(and(eq(caseTable.risk_category, priority!), eq(caseTable.status, status!)))
        .orderBy(caseTable.id);

      return casesList;
    } catch (error) {
      console.error('Error fetching priority and status cases from DB:', error);
      throw error;
    }
  }
}
