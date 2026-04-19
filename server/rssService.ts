import Parser from 'rss-parser';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const parser = new Parser({
  customFields: {
    item: ['media:content', 'media:thumbnail'],
  }
});

const RSS_FEEDS = [
  { url: 'https://feeds.ign.com/ign/news', source: 'IGN' },
  { url: 'https://www.polygon.com/rss/index.xml', source: 'Polygon' },
  { url: 'https://www.gamespot.com/feeds/news/', source: 'GameSpot' }
];

export async function fetchAndFilterRSS() {
  console.log('Fetching RSS feeds...');
  
  for (const feed of RSS_FEEDS) {
    try {
      const parsedFeed = await parser.parseURL(feed.url);
      
      for (const item of parsedFeed.items) {
        // Prepare title and content for regex matching
        const title = item.title || '';
        const content = item.contentSnippet || item.content || '';
        
        // Match GTA 6 or Rockstar
        const regexMatch = /(gta 6|grand theft auto 6|gta vi|grand theft auto vi|rockstar)/i;
        
        if (regexMatch.test(title) || regexMatch.test(content)) {
          
          // Check for duplication
          const existingNews = await prisma.newsItem.findFirst({
            where: { link: item.link }
          });

          if (!existingNews) {
            
            // Try to extract an image from RSS if available, otherwise fallback to null
            let image = null;
            if (item['media:content'] && item['media:content']['$'] && item['media:content']['$']['url']) {
               image = item['media:content']['$']['url'];
            } else if (item['media:thumbnail'] && item['media:thumbnail']['$'] && item['media:thumbnail']['$']['url']) {
               image = item['media:thumbnail']['$']['url'];
            }
            
            // Infer category based on text
            let category = 'Community';
            if (/(leak|documents|confidential)/i.test(title)) category = 'Leaks';
            else if (/(rumor|theory|expected|insider)/i.test(title)) category = 'Rumors';
            else if (/rockstar/i.test(title)) category = 'Official'; // Close enough guess

            const newNewsData = {
              title: title.slice(0, 200), // Prisma strings limits usually shouldn't matter for sqlite but good practice
              source: feed.source,
              summary: content.substring(0, 180) + (content.length > 180 ? '...' : ''),
              content: content,
              image: image,
              timestamp: item.pubDate ? new Date(item.pubDate) : new Date(),
              link: item.link || '#',
              category: category
            };

            await prisma.newsItem.create({
              data: newNewsData
            });

            console.log(`[RSS] Inserted new GTA 6 article: ${title}`);
          }
        }
      }
    } catch (error) {
      console.error(`Failed to fetch or parse feed from ${feed.source}:`, (error as any).message);
    }
  }

  console.log('RSS Fetch complete.');
}
