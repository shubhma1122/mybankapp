// src/cases/cases.controller.ts
import {
  Controller,
  Get,
  InternalServerErrorException,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { CaseQueryDto } from '../dto/casequery.dto';
import { CasesService } from '../service/cases.service';
import { CaseDto } from '../dto/case.dto';
import { CaseEntity } from '../domain/entities/case.entity';

@Controller('api/v1')
// @UseGuards(JwtAuthGuard) // Uncomment if JWT auth is needed
export class CasesController {
  constructor(private readonly CasesService: CasesService) {}
  @Get('/cases')
  async getCases(@Query() query: CaseQueryDto): Promise<CaseEntity[]> {
    try {
      const { priority, status } = query;
      const cases = await this.CasesService.getCases(query);
      return cases;
    } catch (error) {
      console.error('Error fetching cases:', error);
      throw new InternalServerErrorException('Failed to fetch cases');
    }
  }

  @Get('/case/:caseId')
  async getCaseDetails(@Param('caseId') caseId: string): Promise<CaseEntity> {
    try {
      return await this.CasesService.getCaseDetails(caseId);
    } catch (error) {
      console.error('Error fetching case details:', error);
      throw new InternalServerErrorException('Failed to fetch case details');
    }
  }
}
