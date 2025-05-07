import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';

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

  app.enableCors({
    origin: configService.get('CORS_ORIGIN', 'http://localhost:3000'),
    methods: configService.get(
      'CORS_METHODS',
      'GET,HEAD,PUT,PATCH,POST,DELETE',
    ),
    allowedHeaders: configService.get(
      'CORS_ALLOWED_HEADERS',
      'Content-Type,x-api-key',
    ),
    credentials: configService.get('CORS_CREDENTIALS', 'false') === 'true',
    maxAge: parseInt(configService.get('CORS_MAX_AGE', '86400')),
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
