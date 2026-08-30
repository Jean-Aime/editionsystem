import { PrismaClient } from '@prisma/client';

// Singleton pattern to prevent multiple Prisma instances
const globalForPrisma = global as unknown as { prisma: PrismaClient };

const prisma = globalForPrisma.prisma || new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
  errorFormat: 'pretty',
  datasources: {
    db: {
      url: process.env.DATABASE_URL,
    },
  },
});

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

// Track connection status for health checks
let dbConnected = false;
export const isDatabaseConnected = () => dbConnected;

// Retry connection with exponential backoff
const MAX_RETRIES = 5;
const BASE_DELAY_MS = 1000;

async function connectWithRetry(attempt: number = 0): Promise<void> {
  try {
    await prisma.$connect();
    dbConnected = true;
    console.log('✅ Database connected successfully (PostgreSQL)');
  } catch (error: any) {
    dbConnected = false;
    const delay = Math.min(BASE_DELAY_MS * Math.pow(2, attempt), 30000);
    const remaining = MAX_RETRIES - attempt - 1;

    if (remaining > 0) {
      console.warn(
        `⚠️  Database connection failed (attempt ${attempt + 1}/${MAX_RETRIES}): ${error.message}`
      );
      console.warn(`   Retrying in ${delay / 1000}s... (${remaining} retries left)`);
      await new Promise((resolve) => setTimeout(resolve, delay));
      return connectWithRetry(attempt + 1);
    }

    console.error(`❌ Database connection failed after ${MAX_RETRIES} attempts: ${error.message}`);
    console.error('   Server will continue running but database-dependent routes will fail.');
    console.error('   Check your DATABASE_URL environment variable on Render.');
  }
}

// Start connection (non-blocking — server starts even if DB is down)
connectWithRetry();

// Graceful shutdown
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  await prisma.$disconnect();
  process.exit(0);
});

export default prisma;
