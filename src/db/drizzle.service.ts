import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import mysql from 'mysql2/promise';
import { drizzle, MySql2Database } from 'drizzle-orm/mysql2';
import * as schema from '../db/schema';

@Injectable()
export class DrizzleService implements OnModuleInit, OnModuleDestroy {
  private pool: mysql.Pool | undefined;
  public db: MySql2Database<typeof schema> | undefined;

  async onModuleInit() {
    this.pool = mysql.createPool({
      uri: process.env.DATABASE_URL!,
      connectionLimit: Number(process.env.POOL_MAX_LIMIT), // Optional: configure pool size
    });

    this.db = drizzle(this.pool, { schema, mode: 'default' });
  }

  async onModuleDestroy() {
    if (this.pool) {
      await this.pool.end();
    }
  }
}
