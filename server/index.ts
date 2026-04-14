import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import cron from 'node-cron';
import { fetchAndFilterRSS } from './rssService';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

async function seedDatabase() {
  try {
    const newsCount = await prisma.newsItem.count();
    if (newsCount === 0) {
      console.log('Seeding initial news items...');
      
      const seedData = [
        {
          title: "Massive Footage Leak (90 Videos)",
          source: "GTAForums",
          summary: "An unprecedented leak displaying early alpha footage, confirming protagonist names (Jason and Lucia) and the Vice City setting. This event rocked the entire gaming industry and forced developers to issue a statement acknowledging the intrusion while reassuring fans that production would not be impacted.",
          category: "Leaks",
          link: "https://rockstargames.com/newswire",
          image: "/images/news/leak_footage.png",
          timestamp: new Date("2022-09-18T14:30:00Z")
        },
        {
          title: "Trailer 1 Reveal",
          source: "Rockstar Official",
          summary: "Official trailer dropping early due to a Twitter leak, confirming Leonida state, social media mechanics, and modern Vice City. Shattering concurrent viewership records on YouTube, the vibrant Florida-inspired aesthetic immediately set a new standard for modern open-world graphics engines.",
          category: "Official",
          link: "https://www.youtube.com/watch?v=QdBZY2fkU-0",
          image: "/images/news/trailer_reveal.png",
          timestamp: new Date("2023-12-04T23:10:00Z")
        },
        {
          title: "Lucia's Voice Actor Revealed",
          source: "IMDb / Portfolio Discovery",
          summary: "Fans cross-referenced the voice from Trailer 1 with various actresses, pointing strongly toward a specific rising talent. By isolating audio channels and matching phonetic signatures from indie projects, the community reached a terrifyingly fast consensus on the lead actress's identity.",
          category: "Rumors",
          link: "https://rockstargames.com",
          image: "/images/news/voice_actor.png",
          timestamp: new Date("2024-02-12T09:00:00Z")
        },
        {
          title: "Spring 2025 Internal Delay",
          source: "Kotaku",
          summary: "Report stating production is falling behind, potentially pushing the release window into late 2025 or even 2026. Insiders cite the complexity of the AI systems running the massive NPC crowds in Vice City as the primary bottleneck holding up final certification.",
          category: "Leaks",
          link: "https://kotaku.com",
          image: "/images/news/delay_rumor.png",
          timestamp: new Date("2024-03-24T16:45:00Z")
        },
        {
          title: "Crypto Integration Rumor",
          source: "CryptoGaming News",
          summary: "Rumors surfaced that GTA 6 would feature a play-to-earn cryptocurrency. Strongly denied by industry insiders who confirmed that while an in-game simulated stock market similar to the BAWSAQ from GTA V would return, it would strictly remain disconnected from real-world blockchain technology.",
          category: "Rumors",
          link: "https://rockstargames.com",
          image: "/images/news/crypto_rumor.png",
          timestamp: new Date("2023-05-11T11:20:00Z")
        },
        {
          title: "Project Americas Document",
          source: "Anonymous Pastebin",
          summary: "Early rumors claiming the game would span North and South America with a shifting timeline. Elements were true, but scale was exaggerated. The document correctly predicted the 'Narcos' drug-smuggling theme but drastically overestimated the hardware capabilities required to render multiple contiguous countries.",
          category: "Rumors",
          link: "https://rockstargames.com/newswire",
          image: "/images/news/project_americas.png",
          timestamp: new Date("2021-07-06T08:15:00Z")
        },
        {
          title: "Rockstar Updates Terms of Service Before Expected GTA 6 Announcement",
          source: "Rockstar Newswire",
          summary: "A sudden update to the EULA points towards a massive influx of new users and outlines specific content creator guidelines for the next Grand Theft Auto installment. This unprecedented move by Rockstar Games has sparked intense speculation across community forums.",
          category: "Official",
          link: "https://www.rockstargames.com/newswire/article/gta-v-community-guidelines",
          image: "/images/news/news_official_gta6_1776193494170.png",
          timestamp: new Date("2026-04-10T12:00:00Z")
        },
        {
          title: "GTA 6 Map Expansion Theory: Why Cuba Might Be Included",
          source: "Reddit - r/GTA6",
          summary: "Fans analyze flight paths from the first trailer and compare it to real-world coordinates leading straight from Vice City to the Caribbean. A newly surfaced megathread on r/GTA6 breaks down the pixel-by-pixel analysis of the skybox.",
          category: "Community",
          link: "https://www.reddit.com/r/GTA6/comments/map_expansion_theory",
          image: "/images/news/news_map_theory_1776193507661.png",
          timestamp: new Date("2026-04-12T15:30:00Z")
        },
        {
          title: "Massive GTA 6 Character Roster Leaked via Internal Document",
          source: "Unknown Source",
          summary: "An unverified confidential document claims over 50 unique interactable side-characters, including a return of a familiar face from the 3D universe. This document, which briefly appeared on an obscure hacking forum before being scrubbed, details a dynamic faction system.",
          category: "Leaks",
          link: "https://boards.4chan.org/v/catalog",
          image: "/images/news/news_leaks_document_1776193545378.png",
          timestamp: new Date("2026-02-28T09:15:00Z")
        },
        {
          title: "Rumor: New RAGE Engine Physics Will Revolutionize Vehicles in GTA 6",
          source: "Tech Gaming",
          summary: "Deep dive into the rumored proprietary physics engine upgrade specifically designed for vehicular combat and ultra-realistic drifting in Vice City. Reports claim that the driving mechanics have been completely overhauled from GTA V, striking a balance between the arcade feel of V and the weighted realism of IV.",
          category: "Rumors",
          link: "https://www.techradar.com/gta-6-engine-rumors",
          image: "/images/news/news_rumors_physics_1776193525815.png",
          timestamp: new Date("2026-03-24T16:45:00Z")
        }
      ];

      await prisma.newsItem.createMany({ data: seedData });
      console.log('Seeding complete! Inserted ' + seedData.length + ' items.');
    }
  } catch (error) {
    console.error('Error seeding database:', error);
  }
}

// Call seed immediately
seedDatabase().then(() => {
  // Fetch latest RSS news on startup after seeding is complete
  fetchAndFilterRSS();
});

// Schedule RSS fetch every 15 minutes
cron.schedule('*/15 * * * *', () => {
  fetchAndFilterRSS();
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'GTA 6 Hype Tracker API is running' });
});

app.get('/api/news', async (req, res) => {
  try {
    const news = await prisma.newsItem.findMany({
      orderBy: { timestamp: 'desc' }
    });
    res.json(news);
  } catch (error) {
    console.error('Failed to fetch news:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Start server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

// Trigger restart
  
   
    
 
