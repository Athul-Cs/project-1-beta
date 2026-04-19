import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const result = await prisma.newsItem.deleteMany({
    where: { title: { contains: "Auto-Update Test" } }
  });
  console.log(`Deleted ${result.count} test upload(s).`);
}
main().catch(console.error).finally(() => prisma.$disconnect());
