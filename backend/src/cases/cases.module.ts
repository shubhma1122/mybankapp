import { forwardRef, Module } from '@nestjs/common';
import { CasesController } from './controllers/cases.controller';
import { CasesService } from './service/cases.service';
import { AuthModule } from 'src/auth/auth.module';
import { CaseRepository } from './infra/case.repository'; 
import { DatabaseModule } from 'src/db/db.module';
import { RulesModule } from 'src/rules/rules.module';
import { AggregatorModule } from 'src/aggregator/aggregator.module';
import { GraphCaseRepository } from './infra/graphcase.repository';

@Module({
  imports: [
    AuthModule,
    DatabaseModule,
    forwardRef(() => RulesModule),
    forwardRef(() => AggregatorModule),
  ],
  controllers: [CasesController],
  providers: [
    CasesService,
    {
      provide: 'CaseRepositoryInterface',
      useClass: CaseRepository,
    },
    {
      provide: 'GraphCaseRepositoryInterface',
      useClass: GraphCaseRepository, 
    },
  ],
  exports: [CasesService],
})
export class CasesModule {}
