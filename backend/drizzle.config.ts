import { config } from 'dotenv';
import { defineConfig } from 'drizzle-kit';

config({
  path: '../../.env',
});

const isProduction = process.env.NODE_ENV === 'production';

const schemaPath = isProduction ? './src/db/schema.js' : './src/db/schema.ts';

export default defineConfig({
  schema: schemaPath,
  out: './drizzle/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
