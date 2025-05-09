import { AggregateDto } from '../dto/aggregate.dto';
import { onboardingUserDTO } from '../dto/onboardinguser.dto';

//dataCollectorInterface => DataCollectorInterface
//remove onboardingUserDTO from here
export interface dataCollectorInterface {
  getdata(
    onboardingUser: onboardingUserDTO,
    aggregateData: AggregateDto,
  ): Promise<any>;
}
