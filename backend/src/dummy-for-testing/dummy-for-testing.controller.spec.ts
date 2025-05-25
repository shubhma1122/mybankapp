import { Test, TestingModule } from '@nestjs/testing';
import { DummyForTestingController } from './dummy-for-testing.controller';

describe('DummyForTestingController', () => {
  let controller: DummyForTestingController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DummyForTestingController],
    }).compile();

    controller = module.get<DummyForTestingController>(DummyForTestingController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
