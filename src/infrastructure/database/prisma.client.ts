import { PrismaLibSql } from '@prisma/adapter-libsql';
import { PrismaClient } from '../../../generated/prisma/client';

/**
 * Singleton PrismaClient instance.
 *
 * Prisma 7 requires a driver adapter instead of a direct database URL in the
 * schema file. We use @prisma/adapter-libsql with a libSQL-compatible URL so
 * the same code works for local SQLite files (development) and Turso-hosted
 * databases (production).
 *
 * In development, Next.js HMR re-evaluates modules on every change, which
 * would create a new PrismaClient and exhaust the connection pool. We store
 * the instance on `globalThis` to reuse it across hot-reloads.
 *
 * DATABASE_URL format examples:
 *  - Local file (dev):  file:./prisma/dev.db
 *  - Turso (prod):      libsql://<db-name>.turso.io?authToken=<token>
 */

function createPrismaClient(): PrismaClient {
  const url = process.env.DATABASE_URL ?? 'file:./prisma/dev.db';
  const adapter = new PrismaLibSql({ url });

  return new PrismaClient({ adapter });
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma: PrismaClient =
  globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}
