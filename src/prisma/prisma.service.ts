import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';

/**
 * The single PrismaClient for the app. Each client owns a connection pool,
 * so inject this service instead of calling `new PrismaClient()` elsewhere.
 */
@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger(PrismaService.name);

  constructor() {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error('DATABASE_URL is not set');
    }
    // pg waits forever for a connection by default (Prisma 6 used 5s). Without
    // a limit, startup and /health hang instead of failing on a dead database
    super({
      adapter: new PrismaPg({
        connectionString,
        connectionTimeoutMillis: 5_000,
      }),
    });
  }

  // With a driver adapter, $connect() opens nothing, so run a real query
  // at startup to fail fast on a bad URL or a database that is down
  async onModuleInit(): Promise<void> {
    await this.$queryRaw`SELECT 1`;
    this.logger.log('Connected to database');
  }

  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }
}
