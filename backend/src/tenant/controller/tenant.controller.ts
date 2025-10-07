import {
  Controller,
  Get,
  Headers,
  NotFoundException,
  Param,
  UnauthorizedException,
} from '@nestjs/common';

@Controller('tenant')
export class TenantController {
  @Get(':tenantId')
  getTenant(@Param('tenantId') tenantId: string, @Headers('x-api-key') apiKey: string) {
    const isApiKeyValid = apiKey === process.env.External_API_KEY;
    const isTenantValid = tenantId === '1';

    if (!isApiKeyValid) {
      throw new UnauthorizedException({
        success: false,
        message: 'Invalid API Key',
        data: {},
      });
    }

    if (!isTenantValid) {
      throw new NotFoundException({
        success: false,
        message: 'Tenant Not Found',
        data: {},
      });
    }

    return {
      success: true,
      message: 'Tenant fetched successfully',
      data: {
        tenantId,
        tenantName: 'QuickWork',
      },
    };
  }
}
