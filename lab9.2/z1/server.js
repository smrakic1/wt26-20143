const express = require('express');
const pool = require('../baza');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// vraća pozitivan cijeli broj ili null
function pozitivanCijeli(vrijednost) {
  if (typeof vrijednost !== 'number' && typeof vrijednost !== 'string') return null;
  if (!/^[1-9]\d*$/.test(String(vrijednost))) return null;
  const broj = Number(vrijednost);
  return Number.isSafeInteger(broj) ? broj : null;
}

function greskaBaze(res) {
  res.status(500).json({ greska: 'Greška pri radu s bazom' });
}

app.get('/artikli/:id', function (req, res) {
  const id = pozitivanCijeli(req.params.id);
  if (id === null) {
    return res.status(400).json({ greska: 'Neispravan identifikator' });
  }
  pool.query('SELECT id, naziv, kolicina FROM artikli WHERE id = ?', [id], function (err, redovi) {
    if (err) return greskaBaze(res);
    if (redovi.length === 0) return res.status(404).json({ greska: 'Artikal ne postoji' });
    res.json(redovi[0]);
  });
});

app.post('/izdaj', function (req, res) {
  const tijelo = req.body || {};
  const id = pozitivanCijeli(tijelo.id);
  const kolicina = pozitivanCijeli(tijelo.kolicina);
  if (id === null) {
    return res.status(400).json({ greska: 'Neispravan identifikator' });
  }
  if (kolicina === null) {
    return res.status(400).json({ greska: 'Količina mora biti pozitivan cijeli broj' });
  }

  pool.query('SELECT id FROM artikli WHERE id = ?', [id], function (err, redovi) {
    if (err) return greskaBaze(res);
    if (redovi.length === 0) return res.status(404).json({ greska: 'Artikal ne postoji' });

    // Provjera stanja i umanjenje su u istom upitu, pa istovremeni
    // zahtjevi ne mogu spustiti količinu ispod nule.
    pool.query('UPDATE artikli SET kolicina = kolicina - ? WHERE id = ? AND kolicina >= ?',
      [kolicina, id, kolicina], function (err, rezultat) {
        if (err) return greskaBaze(res);
        if (rezultat.affectedRows === 0) {
          return res.status(409).json({ greska: 'Nedovoljno stanje na zalihama' });
        }
        res.json({ poruka: 'Artikal je izdat', id: id, izdato: kolicina });
      });
  });
});

app.listen(8080);
