import { Module } from '@nestjs/common';
import { TenantService } from './service/tenant.service';
import { TenantController } from './controller/tenant.controller';

@Module({
  providers: [TenantService],
  controllers: [TenantController],
})
export class TenantModule {}
