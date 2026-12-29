const express = require('express');
const pool = require('../baza');

const app = express();

app.get('/pregled', function (req, res) {
  pool.query('SELECT naziv, kategorija, kolicina FROM stavka', function (err, stavke) {
    if (err) {
      return res.status(500).json({ greska: 'Greška pri izvršavanju SQL upita' });
    }
    if (stavke.length === 0) {
      return res.json({ poruka: 'Evidencija je prazna' });
    }

    // grupisanje u JavaScript-u, bez SQL agregacija
    const poKategorijama = new Map();
    let ukupnaKolicina = 0;
    stavke.forEach(function (s) {
      if (!poKategorijama.has(s.kategorija)) {
        poKategorijama.set(s.kategorija, { kategorija: s.kategorija, brojStavki: 0, kolicina: 0 });
      }
      const grupa = poKategorijama.get(s.kategorija);
      grupa.brojStavki += 1;
      grupa.kolicina += s.kolicina;
      ukupnaKolicina += s.kolicina;
    });

    res.json({
      kategorije: Array.from(poKategorijama.values()),
      ukupnoStavki: stavke.length,
      ukupnaKolicina: ukupnaKolicina
    });
  });
});

app.listen(8080);
