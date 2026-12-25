import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // เปิดใช้งาน CORS
  app.enableCors({
    origin: 'http://localhost:3001',  // อนุญาตเฉพาะจาก localhost:3001
  });
  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`Application is running on: ${await app.getUrl()}`);
  
}
bootstrap();
