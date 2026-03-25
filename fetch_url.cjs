const https = require('https');

https.get('https://ibb.co/ZpJKdZKQ', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    const match = data.match(/https:\/\/i\.ibb\.co\/[^"']+/g);
    if (match) {
      console.log(match.join('\n'));
    } else {
      console.log('No match found');
    }
  });
}).on('error', (err) => {
  console.log('Error: ' + err.message);
});
