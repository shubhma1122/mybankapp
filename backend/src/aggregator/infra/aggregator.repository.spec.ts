import { Test, TestingModule } from '@nestjs/testing';
import { AggregatorRepository } from './aggregator.repository';

describe('AggregatorRepository', () => {
  let provider: AggregatorRepository;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AggregatorRepository],
    }).compile();

    provider = module.get<AggregatorRepository>(AggregatorRepository);
  });

  it('should be defined', () => {
    expect(provider).toBeDefined();
  });
});
