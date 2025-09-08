import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { AggregateDto } from '../dto/aggregate.dto';
import { CasesService } from 'src/cases/service/cases.service';
import { EnricherInterface } from '../domain/enricher.interface';
import { UserData } from '../dto/relationshipnetwork.dto';
import { GraphResultDTO } from '../dto/graphresult.dto';

@Injectable()
export class EfrEnricher implements EnricherInterface {
  constructor(
    @Inject(forwardRef(() => CasesService))
    @Inject('GraphCaseRepositoryInterface')
    private readonly casesService: CasesService,
  ) {}

  async enrich(aggregateData: AggregateDto): Promise<void> {
    let identities = aggregateData.Identities;
    let onboardingUser = aggregateData.OnboardingUser;
    let userData: UserData = {
      leadId: onboardingUser.uniqueId ?? null,
      visitorId: onboardingUser.visitorId ?? null,
      sessionId: onboardingUser.sessionId ?? null,
      ip: onboardingUser.ip ?? null,
      email: onboardingUser.email ?? null,
      mobile: onboardingUser.uniqueId ?? null,
      disposable: identities.Email.Email_Temporary ?? null,
      prepaid: identities.Phone.Phone_No_Prepaid ?? null,
      riskCategory: null,
      imei: null,
    };

    try {
      // insert user Data into GraphDBaggregateData
      const graphCaseId = await this.casesService.insertUserData(userData);
      aggregateData.OnboardingUser.graphCaseId = graphCaseId ?? undefined;

      let result: GraphResultDTO | null = await this.casesService.getEfrScore(graphCaseId ?? '');

      aggregateData.RelationshipNetwork = {
        EFR_Score: result?.efrScore ?? null,
        Ip_Score: result?.ip ?? null,
        Device_Score: result?.device ?? null,
        Email_Score: result?.email ?? null,
        Mobile_Score: result?.mobile ?? null,
      };
    } catch (err) {
      console.log(err, `Failed to enrich`);
    }
  }
}
