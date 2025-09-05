import { BargadSdkDto } from './bargadsdk.dto';
import { DarknetDto } from './darknet.dto';
import { RelationshipNetworkDto } from './relationshipnetwork.dto';
import { IdentitiesCategoryDto } from './identities.dto';
import { OnboardingUserDto } from './onboardinguser.dto';
import { SocialMediaDto } from './socialmedia.dto';

export class AggregateDto {
  OnboardingUser: OnboardingUserDto;
  Identities: IdentitiesCategoryDto;
  Darknet: DarknetDto;
  BargadData: BargadSdkDto;
  RelationshipNetwork: RelationshipNetworkDto;
  SocialMedia: SocialMediaDto;
}
