import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import fastifyCookie from '@fastify/cookie';

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
  );
  const configService = app.get(ConfigService);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // strips unknown properties
      forbidNonWhitelisted: true, // throw error if unknown properties
      transform: true, // auto-transform payloads to DTO instances
    }),
  );
  await app.register(fastifyCookie, {
    secret: process.env.COOKIE_SECRET || 'change_me',
  });

  const allowedOrigins = ['http://localhost:3000', 'http://localhost:5000'];

  app.enableCors({
    origin: configService.get('CORS_ORIGIN', allowedOrigins),
    methods: configService.get(
      'CORS_METHODS',
      'GET,HEAD,PUT,PATCH,POST,DELETE',
    ),
    allowedHeaders: configService.get(
      'CORS_ALLOWED_HEADERS',
      'Content-Type,x-api-key',
    ), // Added x-api-key
    // credentials: configService.get('CORS_CREDENTIALS', 'false') === 'true',
    credentials: true,
    maxAge: parseInt(configService.get('CORS_MAX_AGE', '86400')),
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
