import { PrismaClient } from '@prisma/client';

// Supabase connection string (password URL-encoded)
const SUPABASE_URL = 'postgresql://postgres:12%40Ubumwe34%2F@db.nhmqquedjlpalpjoppbb.supabase.co:5432/postgres';

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: SUPABASE_URL
    }
  },
  log: ['query', 'info', 'warn', 'error'],
});

async function testSupabaseConnection() {
  console.log('\n🔍 Testing Supabase PostgreSQL Connection...\n');
  
  try {
    // Test connection
    await prisma.$connect();
    console.log('✅ Connected to Supabase PostgreSQL!\n');
    
    // Test query
    const result = await prisma.$queryRaw`SELECT version()`;
    console.log('✅ Database version:', result);
    
    console.log('\n🎉 Supabase connection successful!\n');
    
  } catch (error: any) {
    console.error('\n❌ Connection failed:', error.message);
    console.error('\n🔧 Check:');
    console.error('  1. Connection string is correct');
    console.error('  2. Password is correct (no [YOUR-PASSWORD] placeholder)');
    console.error('  3. Supabase project is active\n');
  } finally {
    await prisma.$disconnect();
  }
}

testSupabaseConnection();
