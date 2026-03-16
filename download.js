const https = require('https');
const fs = require('fs');

function download(url, dest) {
  https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
    const file = fs.createWriteStream(dest);
    res.pipe(file);
    file.on('finish', () => file.close());
  });
}

download("https://i.ibb.co/6wDks1G/lucia.png", "d:\\gitdemo\\SaaS-Project-1\\client\\public\\lucia_real.png");
download("https://i.ibb.co/Vvz3vLz/jason.png", "d:\\gitdemo\\SaaS-Project-1\\client\\public\\jason_real.png");
