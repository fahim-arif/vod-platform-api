import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { TitlesModule } from './titles/titles.module';

@Module({
  imports: [
    // Loads the root .env into process.env before other modules are created
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    TitlesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
