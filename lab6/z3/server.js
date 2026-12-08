const http = require('http');
const fs = require('fs');
const path = require('path');

function escapeXml(tekst) {
  return String(tekst).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function posalji(res, status, polja) {
  let xml = '<?xml version="1.0" encoding="UTF-8"?><odgovor>';
  for (const kljuc in polja) {
    xml += '<' + kljuc + '>' + escapeXml(polja[kljuc]) + '</' + kljuc + '>';
  }
  xml += '</odgovor>';
  res.writeHead(status, { 'Content-Type': 'application/xml; charset=utf-8' });
  res.end(xml);
}

http.createServer(function (req, res) {
  if (req.url !== '/provjera') {
    posalji(res, 404, { poruka: 'Ruta ne postoji' });
    return;
  }
  if (req.method !== 'POST') {
    res.writeHead(405, { Allow: 'POST' });
    res.end();
    return;
  }
  let tijelo = '';
  req.setEncoding('utf8');
  req.on('data', function (dio) { tijelo += dio; });
  req.on('end', function () {
    const parametri = new URLSearchParams(tijelo);
    const sifra = parametri.get('sifra');
    const kolicina = Number(parametri.get('kolicina'));
    if (!sifra || !Number.isInteger(kolicina) || kolicina <= 0) {
      posalji(res, 400, { poruka: 'Potrebna je šifra i pozitivna cijela količina' });
      return;
    }
    fs.readFile(path.join(__dirname, 'katalog.csv'), 'utf-8', function (err, data) {
      if (err) {
        posalji(res, 500, { poruka: 'Greška pri čitanju kataloga' });
        return;
      }
      const artikal = data.split(/\r?\n/).slice(1)
        .map(function (red) { return red.split(','); })
        .find(function (kolone) { return kolone[0] === sifra; });
      if (!artikal) {
        posalji(res, 404, { poruka: 'Nepoznata šifra' });
        return;
      }
      const dostupno = Number(artikal[2]);
      const moze = kolicina <= dostupno;
      posalji(res, moze ? 200 : 409, {
        sifra: sifra,
        trazeno: kolicina,
        dostupno: dostupno,
        poruka: moze ? 'Količina se može izdati' : 'Nedovoljna količina'
      });
    });
  });
}).listen(8080);
