const http = require('http');

const server = http.createServer((req, res) => {
  // Headers aur status code set karna
  res.writeHead(200, {
    'Content-Type': 'text/plain',
    'X-Custom-Header': 'Node-Workshop'
  });

  res.end('Hello World');
});

server.listen(3000, () => {
  console.log('Server chal raha hai: http://localhost:3000');
});