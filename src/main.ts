import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  // app.enableCors({
  //   origin: 'http://localhost:3000/', // or specify your frontend URL(s) as string/array
  //   methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  //   credentials: false, // if you need to pass credentials (cookies, authorization headers)
  //   allowedHeaders: 'Content-Type,x-api-key', // specify allowed headers
  //   maxAge: 86400,
  // });

  app.enableCors({
    origin: configService.get('CORS_ORIGIN', 'http://localhost:3000'), // No trailing slash
    methods: configService.get(
      'CORS_METHODS',
      'GET,HEAD,PUT,PATCH,POST,DELETE',
    ),
    allowedHeaders: configService.get(
      'CORS_ALLOWED_HEADERS',
      'Content-Type,x-api-key',
    ), // Added x-api-key
    credentials: configService.get('CORS_CREDENTIALS', 'false') === 'true',
    maxAge: parseInt(configService.get('CORS_MAX_AGE', '86400')),
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
