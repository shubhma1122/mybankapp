import { forwardRef, Module } from '@nestjs/common';
import { CasesController } from './controllers/cases.controller';
import { CasesService } from './service/cases.service';
import { AuthModule } from 'src/auth/auth.module';
import { CaseRepository } from './infra/case.repository'; // Adjust the import path as necessary
import { DatabaseModule } from 'src/db/db.module';
import { RulesModule } from 'src/rules/rules.module';
import { AggregatorModule } from 'src/aggregator/aggregator.module';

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
      useClass: CaseRepository, // Replace with your actual repository class
    },
  ],
  exports: [CasesService],
})
export class CasesModule {}
