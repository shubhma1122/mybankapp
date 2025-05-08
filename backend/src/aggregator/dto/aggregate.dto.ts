import { IdentitiesCategoryDto } from './identities.dto';
import { SocialMediaDto } from './socialmedia.dto';

export class AggregateDto {
  identities: IdentitiesCategoryDto;
  socilMedia: SocialMediaDto;
}
