import prisma from '../src/config/database';

/**
 * Script to identify and optionally remove duplicate dining entries
 * Run with: npx ts-node scripts/cleanup-dining-duplicates.ts
 */

async function findDuplicates() {
  console.log('🔍 Searching for duplicate dining entries...\n');

  const allDining = await prisma.dining.findMany({
    include: {
      resort: {
        select: {
          name: true,
          slug: true,
        },
      },
    },
    orderBy: [
      { name: 'asc' },
      { resortId: 'asc' },
    ],
  });

  // Group by name and resortId to find duplicates
  const grouped = allDining.reduce((acc, dining) => {
    const key = `${dining.name}-${dining.resortId}`;
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(dining);
    return acc;
  }, {} as Record<string, typeof allDining>);

  // Find entries with duplicates
  const duplicates = Object.entries(grouped).filter(([_, items]) => items.length > 1);

  if (duplicates.length === 0) {
    console.log('✅ No duplicates found!');
    return;
  }

  console.log(`⚠️  Found ${duplicates.length} duplicate groups:\n`);

  duplicates.forEach(([key, items]) => {
    console.log(`📍 ${items[0].name} at ${items[0].resort?.name || 'Unknown Resort'}`);
    console.log(`   ${items.length} duplicate entries:`);
    items.forEach((item, index) => {
      console.log(`   ${index + 1}. ID: ${item.id} | Created: ${item.createdAt.toISOString()} | Active: ${item.isActive}`);
    });
    console.log('');
  });

  console.log('\n📊 Summary:');
  console.log(`Total dining entries: ${allDining.length}`);
  console.log(`Duplicate groups: ${duplicates.length}`);
  console.log(`Total duplicates to remove: ${duplicates.reduce((sum, [_, items]) => sum + items.length - 1, 0)}`);
}

async function removeDuplicates(dryRun = true) {
  console.log(`\n${dryRun ? '🧪 DRY RUN MODE' : '🗑️  DELETION MODE'}\n`);

  const allDining = await prisma.dining.findMany({
    include: {
      resort: {
        select: {
          name: true,
        },
      },
    },
    orderBy: [
      { name: 'asc' },
      { resortId: 'asc' },
      { createdAt: 'desc' }, // Keep the newest entry
    ],
  });

  // Group by name and resortId
  const grouped = allDining.reduce((acc, dining) => {
    const key = `${dining.name}-${dining.resortId}`;
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(dining);
    return acc;
  }, {} as Record<string, typeof allDining>);

  let deletedCount = 0;

  for (const [key, items] of Object.entries(grouped)) {
    if (items.length > 1) {
      // Keep the first (newest) entry, delete the rest
      const [keep, ...toDelete] = items;
      
      console.log(`\n📌 ${keep.name} at ${keep.resort?.name}`);
      console.log(`   ✅ Keeping: ${keep.id} (Created: ${keep.createdAt.toISOString()})`);
      
      for (const item of toDelete) {
        console.log(`   ${dryRun ? '🔍 Would delete' : '❌ Deleting'}: ${item.id} (Created: ${item.createdAt.toISOString()})`);
        
        if (!dryRun) {
          await prisma.dining.delete({
            where: { id: item.id },
          });
          deletedCount++;
        }
      }
    }
  }

  if (dryRun) {
    console.log('\n\n💡 This was a DRY RUN. No data was deleted.');
    console.log('To actually delete duplicates, run: npx ts-node scripts/cleanup-dining-duplicates.ts --delete');
  } else {
    console.log(`\n\n✅ Cleanup complete! Deleted ${deletedCount} duplicate entries.`);
  }
}

async function main() {
  try {
    const shouldDelete = process.argv.includes('--delete');

    await findDuplicates();
    await removeDuplicates(!shouldDelete);

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
