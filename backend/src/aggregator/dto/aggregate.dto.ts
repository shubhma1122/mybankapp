import { bargadSdkDTO } from './bargadSDK.dto';
import { IdentitiesCategoryDto } from './identities.dto';
import { onboardingUserDTO } from './onboardinguser.dto';
import { SocialMediaDto } from './socialmedia.dto';

export class AggregateDto {
  onboardingUser: onboardingUserDTO;
  identities: IdentitiesCategoryDto;
  socilMedia: SocialMediaDto;
  bargadData: bargadSdkDTO;
}
