const http = require('node:http');

const version = '1.0.0';

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');

  if (req.url === '/') {
    return res.end(JSON.stringify({ service: 'shipcheck', version }));
  }

  if (req.url === '/health') {
    return res.end(JSON.stringify({ status: 'ok' }));
  }

  res.statusCode = 404;
  res.end(JSON.stringify({ error: 'Not found' }));
});

if (require.main === module) {
  server.listen(3000, '0.0.0.0', () => {
    console.log('ShipCheck is running at http://localhost:3000');
  });
}

module.exports = server;