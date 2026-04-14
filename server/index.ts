import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Seed the database with initial news items if empty
async function seedDatabase() {
  try {
    const newsCount = await prisma.newsItem.count();
    if (newsCount === 0) {
      console.log('Seeding initial news items...');
      await prisma.newsItem.createMany({
        data: [
          {
            title: "Rockstar Updates Terms of Service Before Expected GTA 6 Announcement",
            source: "Rockstar Newswire",
            summary: "A sudden update to the EULA points towards a massive influx of new users and outlines specific content creator guidelines for the next Grand Theft Auto installment.",
            category: "Official",
            link: "#",
            image: "/images/news/news_official_gta6_1776193494170.png"
          },
          {
            title: "GTA 6 Map Expansion Theory: Why Cuba Might Be Included",
            source: "Reddit - r/GTA6",
            summary: "Fans analyze flight paths from the first trailer and compare it to real-world coordinates leading straight from Vice City to the Caribbean.",
            category: "Community",
            link: "#",
            image: "/images/news/news_map_theory_1776193507661.png"
          },
          {
            title: "Massive GTA 6 Character Roster Leaked via Internal Document",
            source: "Unknown Source",
            summary: "An unverified confidential document claims over 50 unique interactable side-characters, including a return of a familiar face from the 3D universe.",
            category: "Leaks",
            link: "#",
            image: "/images/news/news_leaks_document_1776193545378.png"
          },
          {
            title: "Rumor: New RAGE Engine Physics Will Revolutionize Vehicles in GTA 6",
            source: "Tech Gaming",
            summary: "Deep dive into the rumored proprietary physics engine upgrade specifically designed for vehicular combat and ultra-realistic drifting in Vice City.",
            category: "Rumors",
            link: "#",
            image: "/images/news/news_rumors_physics_1776193525815.png"
          }
        ]
      });
      console.log('Seeding complete!');
    }
  } catch (error) {
    console.error('Error seeding database:', error);
  }
}

// Call seed immediately
seedDatabase();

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
