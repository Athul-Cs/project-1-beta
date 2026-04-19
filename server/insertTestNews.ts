import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  console.log("Waiting 5 seconds before inserting...");
  // Wait is handled by powershell script, but we can do it here just in case:
  // await new Promise(r => setTimeout(r, 5000));
  
  await prisma.newsItem.create({
    data: {
      title: "🚨 BREAKING: Auto-Update Test Verified by AI",
      source: "Antigravity Automated Testing",
      summary: "This is a live-injected test record. If you are seeing this slide in without touching your browser, the Next.js 15-second polling interval is fully operational!",
      category: "Rumors",
      link: "https://www.rockstargames.com/newswire",
      image: "https://files.cults3d.com/uploaders/29080709/illustration-file/d76fba89-ed6a-4d43-bdce-668b81dbb314/GTA-6.jpg",
      timestamp: new Date()
    }
  });
  console.log("Successfully injected test news item!");
}
main().catch(console.error).finally(() => prisma.$disconnect());
