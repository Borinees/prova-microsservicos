import { NestFactory } from '@nestjs/core';
import { UserServiceModule } from './user-service.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(UserServiceModule);
  app.enableCors();

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
  }));
  
  const config = new DocumentBuilder()
    .setTitle('User Service')
    .setDescription('Serviço responsavel pelos usuarios')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('user', app, documentFactory);
  
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
