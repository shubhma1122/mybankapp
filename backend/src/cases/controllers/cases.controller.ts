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
  ParseIntPipe,
  DefaultValuePipe,
} from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { CaseQueryDto } from '../dto/casequery.dto';
import { CasesService } from '../service/cases.service';
import { CaseDto } from '../dto/case.dto';
import { CaseSummaryDto } from '../dto/casesummary.dto';
import { CaseDetailsDto } from '../dto/casedetails.dto';
import { UpdateCaseStatusActionDto } from '../dto/updatestatusaction.dto';
import { entityrelationshipDTO } from '../dto/entityRelationship.dto';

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

  @Get('/entityrelationship')
  async getEntityRelationShip(
    @Query('graph_case_id') graph_case_id: string,
    @Query('depth', new DefaultValuePipe('4'), ParseIntPipe) depth: number,
  ): Promise<entityrelationshipDTO | null> {
    try {
      const data = await this.casesService.getPaths(graph_case_id, depth);

      const nodeMap = new Map();
      const linkMap = new Map();

      for (const path of data) {
        // Process and add unique vertices (nodes)
        for (const vertex of path.vertices) {
          if (!nodeMap.has(vertex._id)) {
            nodeMap.set(
              vertex._id,
              Object.fromEntries(
                Object.entries({
                  id: vertex._id,
                  ...vertex,
                }).filter(ele => !['_key', '_rev', '_id'].includes(ele[0])),
              ),
            );
          }
        }

        // Process and add unique edges (links)
        for (const edge of path.edges) {
          const linkKey = edge._id || `${edge._from}->${edge._to}`;
          if (!linkMap.has(linkKey)) {
            linkMap.set(
              linkKey,
              Object.fromEntries(
                Object.entries({
                  source: edge._from,
                  target: edge._to,
                  ...edge,
                }).filter(ele => !['_key', '_rev'].includes(ele[0])),
              ),
            );
          }
        }
      }

      // Convert Maps to arrays for the graph library
      const graphData = {
        nodes: Array.from(nodeMap.values()),
        links: Array.from(linkMap.values()),
      };

      return graphData;
    } catch (error) {
      throw new InternalServerErrorException('Error in entityrelationship', error);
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
