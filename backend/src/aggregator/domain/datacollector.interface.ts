import { onboardingUserDTO } from '../dto/onboardinguser.dto';

export interface dataCollectorInterface {
  dataCollectorName: string;
  getdata(data: onboardingUserDTO): Promise<any>;
}
