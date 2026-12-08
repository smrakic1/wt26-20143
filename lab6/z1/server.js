


const http = require('http');
const fs = require('fs');
const path = require('path');

http.createServer(function (req, res) {
  if (req.method !== 'GET') {
    res.writeHead(405, { Allow: 'GET' });
    res.end();
    return;
  }
  fs.readFile(path.join(__dirname, 'imenik.txt'), function (err, data) {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ greska: 'Datoteka se ne može pročitati' }));
      return;
    }
    const imenik = data.toString('utf-8')
      .split(/\r?\n/)
      .filter(function (red) { return red.trim() !== ''; })
      .map(function (red) {
        const [ime, prezime, adresa, broj_telefona] = red.split(',');
        return { ime, prezime, adresa, broj_telefona };
      });
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(imenik));
  });
}).listen(8080);
