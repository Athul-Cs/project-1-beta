import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function resetAndTriggerSeed() {
  await prisma.newsItem.deleteMany({});
  console.log("Deleted all News items. Ready for seed!");
}
resetAndTriggerSeed().catch(console.error).finally(() => prisma.$disconnect());
