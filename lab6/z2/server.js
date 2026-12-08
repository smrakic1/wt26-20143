const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

function posalji(res, status, tip, tijelo) {
  res.writeHead(status, { 'Content-Type': tip + '; charset=utf-8' });
  res.end(tijelo);
}

http.createServer(function (req, res) {
  const adresa = url.parse(req.url, true);
  if (adresa.pathname !== '/sazetak') {
    posalji(res, 404, 'text/plain', 'Ruta ne postoji');
    return;
  }
  if (req.method !== 'GET') {
    res.writeHead(405, { Allow: 'GET' });
    res.end();
    return;
  }
  const format = adresa.query.format === undefined ? 'json' : adresa.query.format;
  if (format !== 'json' && format !== 'xml') {
    posalji(res, 400, 'text/plain', 'Nepodržan format. Koristite json ili xml.');
    return;
  }
  fs.readFile(path.join(__dirname, 'podaci.csv'), 'utf-8', function (err, data) {
    if (err) {
      posalji(res, 500, 'text/plain', 'Greška pri čitanju datoteke');
      return;
    }
    const redovi = data.split(/\r?\n/).slice(1).filter(function (r) { return r.trim() !== ''; });
    let ukupnoSati = 0;
    let ukupnoZadataka = 0;
    redovi.forEach(function (red) {
      const kolone = red.split(',');
      ukupnoSati += Number(kolone[1]);
      ukupnoZadataka += Number(kolone[2]);
    });
    const sazetak = { brojZapisa: redovi.length, ukupnoSati, ukupnoZadataka };
    if (format === 'json') {
      posalji(res, 200, 'application/json', JSON.stringify(sazetak));
      return;
    }
    const xml = '<?xml version="1.0" encoding="UTF-8"?>' +
      '<sazetak>' +
      '<brojZapisa>' + sazetak.brojZapisa + '</brojZapisa>' +
      '<ukupnoSati>' + sazetak.ukupnoSati + '</ukupnoSati>' +
      '<ukupnoZadataka>' + sazetak.ukupnoZadataka + '</ukupnoZadataka>' +
      '</sazetak>';
    posalji(res, 200, 'application/xml', xml);
  });
}).listen(8080);
