import { Module } from '@nestjs/common';
import { DrizzleService } from './drizzle.service';

// database.module.ts
@Module({
  providers: [DrizzleService],
  exports: [DrizzleService], // Make it available to other modules
})
export class DatabaseModule {}
