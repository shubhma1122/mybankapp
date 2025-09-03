import fastifyCookie from '@fastify/cookie';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { Logger } from 'nestjs-pino';
import { AppModule } from './app.module';
import * as cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(AppModule, new FastifyAdapter(), {
    bufferLogs: true,
  });
  const configService = app.get(ConfigService);

  app.useLogger(app.get(Logger));
  app.use(cookieParser());

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // strips unknown properties
      forbidNonWhitelisted: true, // throw error if unknown properties
      transform: true, // auto-transform payloads to DTO instances
    }),
  );
  await app.register(fastifyCookie as any, {
    secret: process.env.COOKIE_SECRET || 'change_me',
  });

  const origins = configService
    .get<string>('CORS_ORIGIN', '')
    .split(',')
    .map(origin => origin.trim());

  console.log('origins', origins);

  app.enableCors({
    origin: origins,
    methods: configService.get('CORS_METHODS', 'GET,HEAD,PUT,PATCH,POST,DELETE'),
    allowedHeaders: configService.get('CORS_ALLOWED_HEADERS', 'Content-Type,x-api-key'),
    credentials: true,
    maxAge: parseInt(configService.get('CORS_MAX_AGE', '86400')),
  });

  await app.listen(process.env.PORT ?? 4430, '0.0.0.0');
}
bootstrap();
