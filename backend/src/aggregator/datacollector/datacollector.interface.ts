import { AggregateDto } from '../dto/aggregate.dto';
import { onboardingUserDTO } from '../dto/onboardinguser.dto';

export interface dataCollectorInterface {
  getdata(
    onboardingUser: onboardingUserDTO,
    aggregateData: AggregateDto,
  ): Promise<any>;
}
