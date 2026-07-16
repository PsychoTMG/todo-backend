import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as cookieParser from 'cookie-parser';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(cookieParser());
  app.useGlobalPipes(new ValidationPipe())

  const configService = app.get(ConfigService);
  const port = configService.get('PORT')

  app.enableCors({
    origin: ['http://192.168.0.103:3000',
      'https://apptodo-frontened-vlyuyg-147721-77-232-137-205.traefik.me',
      'http://localhost:3000',],
    credentials: true,
  })

  await app.listen(port, '0.0.0.0', () => { console.log(`Сервер запущен на ${port} порту`) });
}
bootstrap();
