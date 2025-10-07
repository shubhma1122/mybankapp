import { Controller, Get, Headers, Param, UnauthorizedException } from '@nestjs/common';
import { TenantService } from '../service/tenant.service';

@Controller('tenant')
export class TenantController {
  constructor(private readonly tenantService: TenantService) {}

  @Get(':tenantId')
  async getTenant(@Param('tenantId') tenantId: string, @Headers('x-api-key') apiKey: string) {
    const isValid = this.tenantService.validateApiKey(apiKey);

    if (!isValid) {
      throw new UnauthorizedException('Invalid API key');
    }

    return {
      success: true,
      message: 'Tenants fetched successfully.',
      data: [
        {
          Tenant_ID: tenantId,
          Tenant_Name: 'QuickWork',
        },
      ],
    };
  }
}
