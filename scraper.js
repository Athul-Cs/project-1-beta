const https = require('https');
const fs = require('fs');

https.get('https://gta.fandom.com/wiki/Characters_in_GTA_VI', (res) => {
  let data = '';
  res.on('data', (c) => data += c);
  res.on('end', () => {
    const html = data;
    const regex = /<img[^>]+alt="([^"]+)"[^>]+src="([^"]+)"/g;
    let match;
    const images = {};
    while ((match = regex.exec(html)) !== null) {
        if (match[2].includes('.png') || match[2].includes('.jpg') || match[2].includes('.webp')) {
            // Remove sizing parameters from URL to get full size
            let url = match[2].split('/revision/')[0];
            if (url.startsWith('https')) {
                images[match[1]] = url;
            }
        }
    }
    console.log(JSON.stringify(images, null, 2));
  });
});
