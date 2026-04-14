const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function addLeaksLive() {
  console.log("Mocking a live PRISMA insertion sequence to test Polling...");
  
  const mockLeaks = [
    {
      title: "Massive Footage Leak (90 Videos)",
      date: "September 2022",
      source: "GTAForums",
      summary: "An unprecedented leak displaying early alpha footage, confirming protagonist names (Jason and Lucia) and the Vice City setting.",
      category: "Leaks",
      link: "https://x.com/rockstargames"
    },
    {
      title: "Project Americas Document",
      date: "July 2021",
      source: "Anonymous Pastebin",
      summary: "Early rumors claiming the game would span North and South America with a shifting timeline. Elements were true, but scale was exaggerated.",
      category: "Rumors",
      link: "https://www.rockstargames.com/newswire"
    },
    {
      title: "Lucia's Voice Actor Revealed",
      date: "February 2024",
      source: "IMDb / Portfolio Discovery",
      summary: "Fans cross-referenced the voice from Trailer 1 with various actresses, pointing strongly toward a specific rising talent.",
      category: "Rumors",
      link: "https://www.youtube.com/watch?v=QdBZY2fkU-0"
    },
    {
      title: "Crypto Integration Rumor",
      date: "May 2023",
      source: "CryptoGaming News",
      summary: "Rumors surfaced that GTA 6 would feature a play-to-earn cryptocurrency. Strongly denied by industry insiders.",
      category: "Fake",
      link: "https://www.rockstargames.com"
    },
    {
      title: "Spring 2025 Internal Delay",
      date: "March 2024",
      source: "Kotaku",
      summary: "Report stating production is falling behind, potentially pushing the release window into late 2025 or even 2026.",
      category: "Leaks",
      link: "https://kotaku.com"
    }
  ];

  for (const leak of mockLeaks) {
    // Check if it already exists to avoid dupes if run multiple times
    const exists = await prisma.newsItem.findFirst({ where: { title: leak.title }});
    if (!exists) {
      await prisma.newsItem.create({
        data: {
          title: leak.title,
          source: leak.source,
          summary: leak.summary,
          category: leak.category === "Fake" ? "Rumors" : leak.category, // Map fake to rumors
          link: leak.link,
          image: null
        }
      });
      console.log(`Live Insert Triggered: ${leak.title}`);
    }
  }
}

addLeaksLive().catch(console.error).finally(() => process.exit(0));
