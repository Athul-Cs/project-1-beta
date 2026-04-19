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
          summary: "An unprecedented leak displaying early alpha footage, confirming protagonist names (Jason and Lucia) and the Vice City setting. The gaming industry was rocked by the volume of raw data.",
          content: "In one of the most unprecedented cybersecurity breaches in the history of the gaming industry, a user known only as 'teapotuberhacker' uploaded 90 videos from an early test build of Grand Theft Auto 6 directly onto the GTAForums.\n\nThe footage seemingly confirmed the long-standing rumor strings regarding the game's setting: a modern iteration of Vice City. But even more critically, the leaks confirmed the dual-protagonist narrative structure featuring Jason and Lucia. The videos showcased everything from fully voiced debug dialogues, AI pathfinding mechanics in early rendering states, and detailed restaurant interior robberies that strongly echo the diner scene from Pulp Fiction.\n\nFollowing the massive data dump, Rockstar Games officially released a public statement confirming the legitimacy of the intrusion. They reassured shareholders and the deeply passionate fanbase that while the emotional toll on the development team was devastating, the illicit download of source code and early footage would not slow down the production or affect the long-term vision of the title.",
          category: "Leaks",
          link: "https://gtaforums.com/forum/447-gta-vi/",
          image: "/images/news/leak_footage.png",
          timestamp: new Date("2022-09-18T14:30:00Z")
        },
        {
          title: "Trailer 1 Reveal",
          source: "Rockstar Official",
          summary: "Official trailer dropping early due to a Twitter leak, confirming Leonida state, social media mechanics, and modern Vice City. Shattering concurrent viewership records on YouTube.",
          content: "Rockstar Games originally scheduled the premiere of Trailer 1 for exactly 9:00 AM ET. However, a low-quality, watermarked version of the trailer leaked onto social media platform X (formerly Twitter) several hours prior. In response, Rockstar immediately detonated their carefully calculated PR schedule, tweeting 'Our trailer has leaked so please watch the real thing on YouTube' and setting the video live worldwide.\n\nThe trailer itself was a masterpiece in visual storytelling, set to the iconic track 'Love Is A Long Road' by Tom Petty. It confirmed that the state surrounding Vice City is officially named 'Leonida,' an obvious stand-in for Florida. Visually, the trailer highlighted a massive leap in NPC density and behavioral logic, showing distinct crowds acting dynamically on beaches, in nightclubs, and deep within the swamps of the Everglades equivalents.\n\nA significant slice of the trailer focused on an in-game social media platform heavily mimicking TikTok or Instagram Reels, confirming that the digital culture of the 2020s forms the satirical backbone of the game's core narrative.",
          category: "Official",
          link: "https://www.youtube.com/watch?v=QdBZY2fkU-0",
          image: "/images/news/trailer_reveal.png",
          timestamp: new Date("2023-12-04T23:10:00Z")
        },
        {
          title: "Lucia's Voice Actor Revealed",
          source: "IMDb / Portfolio Discovery",
          summary: "Fans cross-referenced the voice from Trailer 1 with various actresses, pointing strongly toward a specific rising talent by matching phonetic signatures.",
          content: "The Grand Theft Auto community is known for its rigorous investigative skills. Following the release of the first trailer, a massive coordinated effort to identify the voice of Lucia began.\n\nFans isolated the audio channels when Lucia speaks the infamous 'Bad luck, I guess' line, processing the waveform and comparing it against thousands of publicly available acting reels on Vimeo and YouTube. After a few weeks of dead ends, the consensus strongly gravitated toward a specific, rising New York-based actress with a primarily theatrical background.\n\nWhile Rockstar Games traditionally enforces legendary NDA (Non-Disclosure Agreement) walls during production, circumstantial evidence began to pile up. The suspected actress's résumé was scrubbed from several online casting portals exactly when Trailer 1 went live, and her LinkedIn connections included several motion capture directors actively employed at Rockstar North.",
          category: "Rumors",
          link: "https://www.ign.com/games/grand-theft-auto-vi",
          image: "/images/news/voice_actor.png",
          timestamp: new Date("2024-02-12T09:00:00Z")
        },
        {
          title: "Spring 2025 Internal Delay",
          source: "Kotaku",
          summary: "Report stating production is falling behind, potentially pushing the release window into late 2025 or even 2026 due to extreme AI system bottlenecks.",
          content: "A highly circulated report published today outlined internal anxieties at Rockstar Games, stating development on Grand Theft Auto VI is 'falling behind.' Initially slated internally for a Spring 2025 launch, management is now seemingly bracing for a Fall 2025 or even potentially a 2026 release.\n\nAccording to anonymous sources, who requested strict confidentiality out of fear of company reprisal, the core bottleneck holding up progress relates to the staggeringly complex AI systems needed to run Vice City. Unlike previous titles, the pedestrian logic dictates that NPCs maintain schedules, remember encounters, and react uniquely to a massive web of environmental variables. Ensuring this system runs flawlessly across current-gen console hardware is proving more tedious than anticipated.\n\nThe report indicates that while a delay is not officially mandated, the 'Fall 2025 fallback' is being actively discussed in executive meetings. Rockstar’s notoriously polished delivery standards make it highly likely they will invoke the delay rather than launch a sub-optimal experience.",
          category: "Leaks",
          link: "https://kotaku.com/gta-6-release-date-delay-rockstar-ps5-xbox-2026-1851361284",
          image: "/images/news/delay_rumor.png",
          timestamp: new Date("2024-03-24T16:45:00Z")
        },
        {
          title: "Crypto Integration Rumor",
          source: "CryptoGaming News",
          summary: "Rumors surfaced that GTA 6 would feature a play-to-earn cryptocurrency. Strongly denied by industry insiders who confirmed it will strictly be an in-game simulated market.",
          content: "For almost two years, aggressive rumors fueled by WEB3 enthusiasts circulated the internet claiming Grand Theft Auto 6 would act as the vehicle for mainstream cryptocurrency integration. Theories suggested players could extract genuine monetary value through in-game smuggling missions and convert it to a tangible 'Rockstar Coin.'\n\nThese claims have been explicitly and definitively shut down by reliable industry journalists. According to internal sources, Rockstar has actively decided against entering the volatile and legally complex world of NFTs and decentralized currencies.\n\nHowever, players will absolutely see a digital financial market in the game. Much like the BAWSAQ and LCN from Grand Theft Auto V, players will manage stocks, but entirely through a satirical, localized ingame economy that remains entirely disconnected from real-world blockchain ledgers. The stock market will be deeply manipulated by the player's storyline choices, allowing for dynamic financial scaling without the legal nightmare of authentic crypto.",
          category: "Rumors",
          link: "https://www.forbes.com/sites/paultassi/2023/10/24/no-gta-6-does-not-have-real-cryptocurrency/",
          image: "/images/news/crypto_rumor.png",
          timestamp: new Date("2023-05-11T11:20:00Z")
        },
        {
          title: "Project Americas Document",
          source: "Anonymous Pastebin",
          summary: "Early rumors claiming the game would span North and South America with a shifting timeline. Ultimately found to be heavily exaggerated regarding scale.",
          content: "Before any official word came from Rockstar, an infamous pastebin dubbed 'Project Americas' became the holy text of GTA speculation. The document alleged that the new game would not only feature Vice City but also a massive, fully rendered fictionalized slice of Rio de Janeiro, dropping players directly into an international drug smuggling ring.\n\nFurthermore, the document claimed the narrative would take place dynamically over multiple decades, beginning in the 1970s and 1980s, forcing the city architectures and vehicles to physically change over time. \n\nWhile incredibly ambitious, retrospective analyses and recent leaks confirm that 'Project Americas' was heavily exaggerated. Rockstar did indeed explore expanding into South America during pre-production, but scaled the map down to maintain their renowned obsession with ultra-dense interior details. The final target became the State of Leonida, bringing the timeline strictly into the modern era to heavily satirize contemporary America instead.",
          category: "Rumors",
          link: "https://www.polygon.com/2018/3/6/17084988/gta-6-release-date-vice-city-project-americas",
          image: "/images/news/project_americas.png",
          timestamp: new Date("2021-07-06T08:15:00Z")
        },
        {
          title: "Rockstar Updates Terms of Service Before Expected GTA 6 Announcement",
          source: "Rockstar Newswire",
          summary: "A sudden update to the EULA points towards a massive influx of new users and outlines specific content creator guidelines for the next installment.",
          content: "In a quiet, unannounced Friday afternoon update, Rockstar Games systematically overhauled their Terms of Service and End User License Agreement across all their digital storefronts and social clubs.\n\nThe most notable additions relate strictly to content creation, streaming guidelines, and multiplayer modding frameworks. Specifically, the verbiage targets 'third-party roleplay servers'—an explicit acknowledgment of how successful frameworks like FiveM and NoPixel have been at extending the lifespan of GTA V. Rockstar's updated TOS introduces a formal path to licensing, highly suggesting that Grand Theft Auto 6's online component is being built from the ground up to natively accommodate roleplay communities.\n\nLegal analysts note that companies rarely do a clean sweep of their core EULA unless they are laying the groundwork to announce an incredibly high-traffic piece of software that requires immediate, bulletproof contractual protections.",
          category: "Official",
          link: "https://www.rockstargames.com/legal",
          image: "/images/news/news_official_gta6_1776193494170.png",
          timestamp: new Date("2026-04-10T12:00:00Z")
        },
        {
          title: "GTA 6 Map Expansion Theory: Why Cuba Might Be Included",
          source: "Reddit - r/GTA6",
          summary: "Fans analyze flight paths from the first trailer and compare it to real-world coordinates leading straight from Vice City to the Caribbean.",
          content: "A megathread on the bustling r/GTA6 subreddit has gained massive traction after several users began triangulating specific skybox assets glimpsed in the game’s first trailer. By mapping out the trajectory of commercial aircraft seen trailing over the Vice City skyline and comparing them with real-world flight paths from Miami International, players believe they have identified a hidden landmass roughly equivalent to Cuba or the Bahamas.\n\nThe theory relies on Rockstar's historical tendency to include separated islands (like Guarma in Red Dead Redemption 2 or Cayo Perico in GTA Online). Theorists suggest that at a certain point in Jason and Lucia's narrative arc, the pair will be forced to flee Leonida jurisdiction, hopping a seaplane or cigarette boat toward a Caribbean-inspired archipelago.\n\nWhile purely speculative, the theory is bolstered by code strings found in previous data dumps referencing 'Islands_South' and unique weather logic dictating tropical hurricane formations that seemingly originate off the mainland grid.",
          category: "Community",
          link: "https://www.reddit.com/r/GTA6/",
          image: "/images/news/news_map_theory_1776193507661.png",
          timestamp: new Date("2026-04-12T15:30:00Z")
        },
        {
          title: "Massive GTA 6 Character Roster Leaked via Internal Document",
          source: "Unknown Source",
          summary: "An unverified confidential document claims over 50 unique interactable side-characters, including a return of a familiar face from the 3D universe.",
          content: "Spotted briefly on obscure hacking forums before being quickly scrubbed by targeted copyright takedown notices, a blurry photograph of dual monitor screens displaying what appears to be a 'Character Hierarchy Blueprint' has leaked.\n\nThe blueprint lays out the interpersonal relationships of over fifty unique, fully-voiced story mode characters. The network maps out various rival cartels, corrupt municipal politicians, and local Florida-parody eccentrics. Most controversially, the nodes trace back to an established character from GTA Vice City Stories, implying Rockstar may finally be bridging the strict canon gap between the 3D-era and HD-era universes.\n\nIndustry veterans warn to take this with a grain of salt. Forging design documents is relatively easy for skilled graphic designers, but the specific nomenclature used—such as internal Rockstar engine acronyms found scribbled in the margins—has given the leak an uncomfortable level of credibility.",
          category: "Leaks",
          link: "https://gtaforums.com/forum/447-gta-vi/",
          image: "/images/news/news_leaks_document_1776193545378.png",
          timestamp: new Date("2026-02-28T09:15:00Z")
        },
        {
          title: "Rumor: New RAGE Engine Physics Will Revolutionize Vehicles",
          source: "Tech Gaming",
          summary: "Deep dive into the rumored proprietary physics engine upgrade specifically designed for vehicular combat and ultra-realistic drifting in Vice City.",
          content: "Under the hood, Grand Theft Auto titles have always been driven by the proprietary Rockstar Advanced Game Engine (RAGE). Over the past decade, the engine has seen massive optimizations regarding lighting and volumetric fog, primarily to accommodate Red Dead Redemption 2. But insiders suggest the massive technological leap for GTA VI is squarely focused on vehicular physics.\n\nRumors state the suspension mechanics have been entirely rewritten from scratch. Cars will no longer pivot on central axis points as they heavily did in GTA V; instead, weight distribution will dynamically shift based on trunk payloads, tire pressure variables, and aftermarket modifications. If a player damages the aerodynamic spoiler during a pursuit, the high-speed drag coefficient will drastically reduce stability.\n\nMost intriguingly, data miners assert that the game features simulated aquaplaning when driving through sudden South Florida torrential downpours. The shift promises a driving experience that successfully bridges the unforgiving weightiness of GTA IV with the accessible fluidity of GTA V.",
          category: "Rumors",
          link: "https://www.techradar.com/news/gta-6",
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
  
   
    
 
