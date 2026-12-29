const express = require('express');
const path = require('path');
const pool = require('../baza');

const app = express();
app.use(express.static(path.join(__dirname, 'public')));

function javno(red) {
  return { id: red.id, naziv: red.naziv };
}

app.get('/prijave', function (req, res) {
  pool.query('SELECT id, naziv FROM prijave ORDER BY id', function (err, redovi) {
    if (err) return res.status(500).json({ greska: 'Greška pri radu s bazom' });
    res.json(redovi.map(javno));
  });
});

app.get('/prijave/:id', function (req, res) {
  if (!/^[1-9]\d*$/.test(req.params.id)) {
    return res.status(400).json({ greska: 'Neispravan identifikator' });
  }
  pool.query('SELECT id, naziv FROM prijave WHERE id = ?', [req.params.id], function (err, redovi) {
    if (err) return res.status(500).json({ greska: 'Greška pri radu s bazom' });
    if (redovi.length === 0) return res.status(404).json({ greska: 'Prijava ne postoji' });
    res.json(javno(redovi[0]));
  });
});

app.listen(8080);
