import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { TitlesModule } from './titles/titles.module';

@Module({
  imports: [PrismaModule, TitlesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
