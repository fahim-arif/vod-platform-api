import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HealthModule } from './health/health.module';
import { PrismaModule } from './prisma/prisma.module';
import { TitlesModule } from './titles/titles.module';

@Module({
  imports: [
    // Loads the root .env into process.env before other modules are created
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    HealthModule,
    TitlesModule,
  ],
})
export class AppModule {}
