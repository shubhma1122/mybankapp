import { Module } from '@nestjs/common';
import { DummyForTestingController } from './dummy-for-testing.controller';

@Module({
  controllers: [DummyForTestingController]
})
export class DummyForTestingModule {}
