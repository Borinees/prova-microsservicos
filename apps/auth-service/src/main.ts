import { NestFactory } from '@nestjs/core';
import { AuthServiceModule } from './auth-service.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AuthServiceModule);
  app.enableCors();

  const config = new DocumentBuilder()
    .setTitle('Auth Service')
    .setDescription('Servico responsavel pela autenticacao')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('auth', app, documentFactory);

  await app.listen(process.env.port ?? 3000);
}
bootstrap();
