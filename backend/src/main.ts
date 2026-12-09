import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: 'http://localhost:5173',
  });

  const port = process.env.PORT || 3000;

  await app.listen(port);

  console.log(
    `Servidor funcionando en http://localhost:${port}`,
  );
}

bootstrap();