// src/cases/cases.controller.ts
import {
  Body,
  Controller,
  Get,
  InternalServerErrorException,
  NotFoundException,
  Param,
  Patch,
  Query,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { CaseQueryDto } from '../dto/casequery.dto';
import { CasesService } from '../service/cases.service';
import { CaseDto } from '../dto/case.dto';
import { CaseEntity } from '../domain/entities/case.entity';
import { CaseSummaryDto } from '../dto/casesummary.dto';
import { CaseDetailsDto } from '../dto/casedetails.dto';
import { UpdateCaseStatusActionDto } from '../dto/updatestatusaction.dto';

@Controller('api/v1')
@UseGuards(JwtAuthGuard) // Uncomment if JWT auth is needed
export class CasesController {
  constructor(private readonly casesService: CasesService) {}
  @Get('/cases')
  async getCases(@Query() query: CaseQueryDto): Promise<CaseDto[]> {
    try {
      const cases = await this.casesService.getCases(query);
      return cases;
    } catch (error) {
      throw new InternalServerErrorException('Failed to fetch cases');
    }
  }

  @Get('/case/:caseId')
  async getCaseDetails(@Param('caseId') caseId: string): Promise<CaseDetailsDto> {
    try {
      let caseDetails = await this.casesService.getCaseDetails(caseId);
      if (caseDetails === null) {
        throw new NotFoundException(`Case with ID ${caseId} not found`);
      }
      return caseDetails;
    } catch (error) {
      throw new InternalServerErrorException('Failed to fetch case details');
    }
  }

  // @Get('/case-rules/:caseId')
  // async getCaseRules(@Param('caseId') caseId: string): Promise<any[]> {
  //   try {
  //     const caseRules = await this.CasesService.getCaseRules(caseId);
  //     return caseRules;
  //   } catch (error) {
  //     console.error('Error fetching case-rules details:', error);
  //     throw new InternalServerErrorException('Failed to fetch case-rules details');
  //   }
  // }
  @Get('/casesummaryinfo')
  async getCaseSummaryInfo(): Promise<CaseSummaryDto | null> {
    try {
      const caseSummaryInfo = await this.casesService.getCaseSummaryInfo();
      if (!caseSummaryInfo) {
        return null;
      }
      return caseSummaryInfo;
    } catch (error) {
      throw new InternalServerErrorException('Failed to fetch case summary info', error);
    }
  }

  @Patch('/case/:id/setactionandstatus')
  async setAction(
    @Param('id') id: string,
    @Body() body: UpdateCaseStatusActionDto,
  ): Promise<{ message: string }> {
    try {
      const caseid = Number(id);
      await this.casesService.setActionAndStatus(caseid, body);

      return { message: 'Status updated successfully' }; // ✅ Send success response
    } catch (error) {
      throw new InternalServerErrorException('Error in setAction', error);
    }
  }
}
