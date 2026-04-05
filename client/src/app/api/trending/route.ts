import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const response = await fetch('https://www.reddit.com/r/GTA6/hot.json?limit=50', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 GTA6HypeTracker/1.0',
        'Accept': 'application/json'
      },
      next: { revalidate: 60 } // Cache for 60 seconds
    });

    if (!response.ok) {
      throw new Error(`Reddit API returned ${response.status}`);
    }

    const json = await response.json();
    const posts = json.data?.children || [];

    // Stop words to filter out
    const stopWords = new Set(['the', 'is', 'in', 'and', 'to', 'a', 'of', 'for', 'on', 'with', 'it', 'this', 'that', 'i', 'my', 'you', 'are', 'be', 'was', 'as', 'at', 'have', 'but', 'not', 'we', 'they', 'from', 'or', 'by', 'what', 'so', 'if', 'just', 'like', 'think', 'about', 'how', 'do', 'can', 'will', 'would', 'could', 'should', 'all', 'any', 'some', 'when', 'who', 'where', 'why', 'there', 'their', 'out', 'up', 'down', 'more', 'has', 'been', 'an', 'me', 'am', 'gta', 'gta6', 'vi', '6', 'game', 'rockstar', 'games']);

    const wordCounts: Record<string, number> = {};

    posts.forEach((post: any) => {
      const text = `${post.data.title} ${post.data.selftext || ''}`.toLowerCase();
      // Remove punctuation and split
      const words = text.replace(/[^a-z0-9\s]/g, '').split(/\s+/);
      
      words.forEach(w => {
        if (w.length > 2 && !stopWords.has(w) && !Number(w)) {
           wordCounts[w] = (wordCounts[w] || 0) + 1;
        }
      });
    });

    // Convert to array, sort by frequency
    let sortedWords = Object.entries(wordCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 30); // Top 30 words

    const maxCount = sortedWords.length > 0 ? sortedWords[0][1] : 1;

    const colors = ["#ff007f", "#00f0ff", "#bf00ff", "#ffff00", "#ff0099", "#00ffcc"];

    const mappedWords = sortedWords.map((entry, index) => {
      const text = entry[0];
      const count = entry[1];
      // Normalize weight between 30 and 100 for the UI
      const weight = Math.max(30, Math.floor((count / maxCount) * 100));
      
      return {
        text: text.toUpperCase(),
        weight: weight,
        color: colors[index % colors.length],
        trend: count % 2 === 0 ? "up" : "down" // Deterministic pseudo-random trend
      };
    });

    return NextResponse.json({ success: true, data: mappedWords });

  } catch (error: any) {
    console.error("Error fetching Reddit feed:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
