import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));

  // Configuración Swagger
  const config = new DocumentBuilder()
    .setTitle('Loan App API')
    .setDescription('Documentación de la API para préstamos, usuarios y autenticación.')
    .setVersion('1.0')
    .addBearerAuth() 
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(process.env.PORT ?? 3000);
  
  console.log('🚀 Aplicación iniciada en: http://localhost:3000');
  console.log('📚 Documentación Swagger: http://localhost:3000/api/docs');
}
bootstrap();
