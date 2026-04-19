import Parser from 'rss-parser';
import { PrismaClient } from '@prisma/client';
import * as cheerio from 'cheerio';

const prisma = new PrismaClient();
const parser = new Parser({
  customFields: {
    item: ['media:content', 'media:thumbnail'],
  }
});

const RSS_FEEDS = [
  { url: 'https://feeds.ign.com/ign/news', source: 'IGN' },
  { url: 'https://www.polygon.com/rss/index.xml', source: 'Polygon' },
  { url: 'https://www.gamespot.com/feeds/news/', source: 'GameSpot' },
  { url: 'https://kotaku.com/rss', source: 'Kotaku' },
  { url: 'https://www.eurogamer.net/feed/news', source: 'Eurogamer' }
];

async function fetchArticleData(articleUrl: string): Promise<{ image: string | null, fullText: string | null }> {
  try {
    const response = await fetch(articleUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    const html = await response.text();
    const $ = cheerio.load(html);
    
    // Extract OG Image
    const ogImage = $('meta[property="og:image"]').attr('content');
    
    // Extract paragraph bodies using aggressive DOM tracking
    let fullText = '';
    
    // Primary targets for most gaming site architecture
    $('article p, .article-body p, main p, .content p').each((_, el) => {
      const text = $(el).text().trim();
      if (text.length > 50) { // filter out useless boilerplate
        fullText += text + '\n\n';
      }
    });

    // Fallback net if site obfuscates <article> tags
    if (!fullText) {
       $('p').each((_, el) => {
          const text = $(el).text().trim();
          if (text.length > 120) { // higher threshold to avoid random nav links
            fullText += text + '\n\n';
          }
       });
    }

    return { 
      image: ogImage || null, 
      fullText: fullText.trim() || null 
    };
  } catch (err) {
    return { image: null, fullText: null };
  }
}

export async function fetchAndFilterRSS() {
  console.log('Fetching RSS feeds...');
  
  for (const feed of RSS_FEEDS) {
    try {
      const parsedFeed = await parser.parseURL(feed.url);
      
      for (const item of parsedFeed.items) {
        // Prepare title and content for regex matching
        const title = item.title || '';
        let content = item.contentSnippet || item.content || '';
        
        // Match GTA 6 or Rockstar
        const regexMatch = /(gta 6|grand theft auto 6|gta vi|grand theft auto vi|rockstar)/i;
        
        if (regexMatch.test(title) || regexMatch.test(content)) {
          
          // Check for duplication
          const existingNews = await prisma.newsItem.findFirst({
            where: { link: item.link }
          });

          if (!existingNews) {
            
            // Try to extract an image from RSS if available, otherwise fallback to null
            let image: string | null = null;
            if (item['media:content'] && item['media:content']['$'] && item['media:content']['$']['url']) {
               image = item['media:content']['$']['url'];
            } else if (item['media:thumbnail'] && item['media:thumbnail']['$'] && item['media:thumbnail']['$']['url']) {
               image = item['media:thumbnail']['$']['url'];
            }
            
            
            if (item.link) {
               console.log(`[RSS] Extrapolating deep DOM architecture for ${title}...`);
               const articleData = await fetchArticleData(item.link);
               
               if (!image && articleData.image) {
                 image = articleData.image;
               }
               
               // If we successfully pulled massive paragraphs, overwrite the useless RSS summary text
               if (articleData.fullText) {
                 content = articleData.fullText;
               }
            }
            
            // Smart Hook Summary Engine (No API Costs)
            const cleanContent = content.replace(/<\/?[^>]+(>|$)/g, "").replace(/\s+/g, " ").trim();
            let smartHook = cleanContent.substring(0, 180);
            const lastPeriod = smartHook.lastIndexOf('.');
            if (lastPeriod > 100) {
              smartHook = smartHook.substring(0, lastPeriod + 1);
            } else if (smartHook.length === 180) {
              smartHook += '...';
            }

            // Infer category based on text
            let category = 'Community';
            if (/(leak|documents|confidential)/i.test(title)) category = 'Leaks';
            else if (/(rumor|theory|expected|insider)/i.test(title)) category = 'Rumors';
            else if (/rockstar/i.test(title)) category = 'Official'; // Close enough guess

            const newNewsData = {
              title: title.slice(0, 200), // Prisma strings limits usually shouldn't matter for sqlite but good practice
              source: feed.source,
              summary: smartHook,
              content: cleanContent,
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
