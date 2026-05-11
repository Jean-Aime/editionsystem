import { PrismaClient } from '@prisma/client';

// Enhanced Prisma Client with connection pooling and error handling
const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
  errorFormat: 'pretty',
});

// Connection test on startup
prisma.$connect()
  .then(() => {
    console.log('✅ Database connected successfully (PostgreSQL)');
  })
  .catch((error) => {
    console.error('❌ Database connection failed:', error.message);
    console.error('\n🔧 TROUBLESHOOTING:');
    console.error('  1. Ensure PostgreSQL is running');
    console.error('  2. Check DATABASE_URL in .env file');
    console.error('  3. Verify database "editionsystem" exists');
    console.error('  4. Check credentials: postgres:BARIHUJE@localhost:5432');
    console.error('  5. Open pgAdmin and verify connection\n');
    process.exit(1);
  });

// Graceful shutdown
process.on('beforeExit', async () => {
  await prisma.$disconnect();
  console.log('\n👋 Database connection closed');
});

export default prisma;
