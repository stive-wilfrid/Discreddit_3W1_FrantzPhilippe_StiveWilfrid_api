import { NestFactory } from '@nestjs/core';
import { AppModule} from './app.module.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import {ValidationPipe} from "@nestjs/common";
import {I18nValidationExceptionFilter, I18nValidationPipe} from "nestjs-i18n";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
      origin: 'http://localhost:4200',
  });

  app.useGlobalPipes(new I18nValidationPipe());
  app.useGlobalFilters(
      new I18nValidationExceptionFilter({
        detailedErrors: false,
      }),
  );

  const config = new DocumentBuilder()
    .setTitle('Discreddit API')
    .setDescription("API de l'application Discreddit")
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
