import { BargadSdkDto } from './bargadsdk.dto';
import { DarknetDto } from './darknet.dto';
import { IdentitiesCategoryDto } from './identities.dto';
import { OnboardingUserDto } from './onboardinguser.dto';
import { SocialMediaDto } from './socialmedia.dto';

export class AggregateDto {
  onboardingUser: OnboardingUserDto;
  identities: IdentitiesCategoryDto;
  darknet: DarknetDto;
  bargadData: BargadSdkDto;
}
