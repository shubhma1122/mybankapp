import { Injectable } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { DrizzleService } from '../../db/drizzle.service';
import { event } from '../../db/schema';

@Injectable()
export class AggregatorRepository {
  constructor(private readonly drizzleService: DrizzleService) {
    // Initialize any necessary dependencies or services here
  }
}
