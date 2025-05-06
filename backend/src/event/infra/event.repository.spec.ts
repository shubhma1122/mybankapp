import { Test, TestingModule } from '@nestjs/testing';
import { EventRepository } from './event.repository';

describe('EventRepository', () => {
  let provider: EventRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EventRepository],
    }).compile();

    provider = module.get<EventRepository>(EventRepository);
  });

  it('should be defined', () => {
    expect(provider).toBeDefined();
  });
});
