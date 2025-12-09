import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { runSeeders } from './database/seeders/main-seeder';
import { DataSource } from 'typeorm';
import { User } from './users/user.entity';

import { TransformInterceptor } from './common/interceptors/transform.interceptor';
import { HttpExceptionFilter } from './common/interceptors/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ---------------------------------------------------
  // GLOBAL PIPES
  // ---------------------------------------------------
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  // ---------------------------------------------------
  // GLOBAL INTERCEPTORS
  // ---------------------------------------------------
  app.useGlobalInterceptors(new TransformInterceptor());

  // ---------------------------------------------------
  // GLOBAL FILTERS
  // ---------------------------------------------------
  app.useGlobalFilters(new HttpExceptionFilter());

  // ---------------------------------------------------
  // SWAGGER CONFIG (CORRECTO Y COMPLETO)
  // ---------------------------------------------------
  const config = new DocumentBuilder()
    .setTitle('TechHelpDesk API')
    .setDescription('API documentation for the Help Desk system')
    .setVersion('1.0')
    .addBearerAuth({
      description: 'Enter JWT token in format: Bearer <token>',
      name: 'Authorization',
      type: 'http',
      in: 'header',
      scheme: 'bearer',
      bearerFormat: 'JWT',
    })
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: { persistAuthorization: true },
  });

  // ---------------------------------------------------
  // AUTOMATIC SEEDERS
  // ---------------------------------------------------
  const dataSource = app.get(DataSource);
  const userCount = await dataSource.getRepository(User).count();

  if (userCount === 0) {
    console.log('🔍 Database empty → Running CSV seeders...');
    await runSeeders(dataSource);
  } else {
    console.log('✔ Database already populated → Seed skipped');
  }

  // ---------------------------------------------------
  // START SERVER
  // ---------------------------------------------------
  await app.listen(3000);

  console.log('🚀 Server running on http://localhost:3000');
  console.log('📄 Swagger docs available at http://localhost:3000/api/docs');
}

bootstrap();
