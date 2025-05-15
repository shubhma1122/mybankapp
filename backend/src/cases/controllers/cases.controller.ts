// src/cases/cases.controller.ts
import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { CaseQueryDto } from '../dto/casequery.dto';
import { CasesService } from '../service/cases.service';
import { CaseDto } from '../dto/case.dto';

@Controller('api/v1')
// @UseGuards(JwtAuthGuard) // Uncomment if JWT auth is needed
export class CasesController {
  constructor(private readonly CasesService: CasesService) {}
  @Get('/cases')
  async getCases(@Query() query: CaseQueryDto): Promise<CaseDto[]> {
    const { priority, status } = query;
    const cases = await this.CasesService.getCases(query);
    return cases;
  }
}
