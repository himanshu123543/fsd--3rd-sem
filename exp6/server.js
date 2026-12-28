const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

// HTML file read karke bhejne ka helper
function serveHtml(fileName) {
  return (req, res) => {
    const filePath = path.join(__dirname, 'pages', fileName);
    fs.readFile(filePath, 'utf8', (err, data) => {
      if (err) {
        return res.status(500).send('File padhne mein error');
      }
      res.setHeader('Content-Type', 'text/html');
      res.send(data);
    });
  };
}

app.get('/', serveHtml('index.html'));
app.get('/about', serveHtml('about.html'));
app.get('/contact', serveHtml('contact.html'));

app.listen(3000, () => console.log('Server: http://localhost:3000'));