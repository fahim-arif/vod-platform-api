import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  // Don't advertise the framework in every response
  app.disable('x-powered-by');
  // Runs onModuleDestroy (e.g. Prisma disconnect) on SIGTERM/SIGINT
  app.enableShutdownHooks();
  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
