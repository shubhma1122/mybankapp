import { OnboardingUserDto } from 'src/aggregator/dto/onboardinguser.dto';
import { CreateEventEntity, EventEntity } from './events.entity';

export interface EventRepositoryInterface {
  getEventData(
    onboardingUser: OnboardingUserDto,
  ): Promise<EventEntity[] | null>;
  postEventData(data: CreateEventEntity): Promise<boolean>;
}
