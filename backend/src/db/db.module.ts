import { Module } from '@nestjs/common';
import { DrizzleService } from './drizzle.service';
import { ArangoService } from './arango.service';

// database.module.ts
@Module({
  providers: [DrizzleService,ArangoService],
  exports: [DrizzleService,ArangoService], // Make it available to other modules
})
export class DatabaseModule {}
