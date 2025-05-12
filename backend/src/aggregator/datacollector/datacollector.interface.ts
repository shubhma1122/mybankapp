import { AggregateDto } from '../dto/aggregate.dto';
import { OnboardingUserDto } from '../dto/onboardinguser.dto';

//dataCollectorInterface => DataCollectorInterface // done
//remove onboardingUserDTO from here  // done
export interface DataCollectorInterface {
  getdata(aggregateData: AggregateDto): Promise<any>;
}
