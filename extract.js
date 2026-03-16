const https = require('https');
https.get("https://i.ibb.co/6wDks1G/lucia.png", res => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => console.log(body.substring(0, 2000)));
});
