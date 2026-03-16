const https = require('https');
const chars = ['Brian Heder', 'Cal Hampton', 'Boobie Ike', 'Dre\'Quan Priest', 'Bae-Luxe', 'Roxy', 'Raul Bautista'];

async function getImages() {
  for (const c of chars) {
    await new Promise(resolve => {
      https.get(`https://gta.fandom.com/api.php?action=query&prop=pageimages&pithumbsize=500&titles=${encodeURIComponent(c)}&format=json`, (res) => {
        let d = '';
        res.on('data', chunk => d+=chunk);
        res.on('end', () => {
             const json = JSON.parse(d);
             const pages = json.query?.pages;
             if (pages) {
                const keys = Object.keys(pages);
                if (keys[0] !== '-1') {
                   console.log(c, "=>", pages[keys[0]].thumbnail?.source);
                }
             }
             resolve();
        });
      });
    });
  }
}
getImages();
