import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

const port = process.env.PORT;
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const apprunning =await app.listen(port ?? 8000);
  console.log("app is running on port", port);
  return apprunning;
}
bootstrap();
