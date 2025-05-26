import { forwardRef, Module } from '@nestjs/common';
import { RulesController } from './controller/rules.controller';
import { RulesService } from './service/rules.service';
import { AuthModule } from 'src/auth/auth.module';
import { RulesRepository } from './infra/rule.repository';
import { DatabaseModule } from 'src/db/db.module';
import { CasesModule } from 'src/cases/cases.module';

@Module({
  imports: [AuthModule, DatabaseModule, forwardRef(() => CasesModule)],
  controllers: [RulesController],
  providers: [
    RulesService,
    {
      provide: 'RulesRepositoryInterface',
      useClass: RulesRepository,
    },
  ],
  exports: [
    'RulesRepositoryInterface',
    RulesService, // Exporting RulesService to be used in other modules
  ],
})
export class RulesModule {}
