// redis.provider.ts
import { Redis } from 'ioredis';

export const RedisProvider = {
  provide: 'REDIS_CLIENT',
  useFactory: async () => {
    const redis = new Redis({
      host: 'localhost',
      port: 6379,
    });
    redis.on('connect', () => {
      console.log('Redis connected successfully');
    });

    redis.on('error', err => {
      console.error('Redis connection error:', err);
    });

    return redis;
  },
};
