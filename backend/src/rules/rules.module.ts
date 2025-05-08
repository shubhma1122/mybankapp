import { Module } from '@nestjs/common';
import { RulesController } from './controller/rules.controller';
import { RulesService } from './rules.service';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [AuthModule],
  controllers: [RulesController],
  providers: [RulesService],
})
export class RulesModule {}
