// POČETNA (nesigurna) verzija: SELECT * šalje i povjerljiva polja klijentu.
// Ostavljena samo radi poređenja sa server.js.
const express = require('express');
const path = require('path');
const pool = require('../baza');

const app = express();

app.get('/', function (req, res) {
  res.sendFile(path.join(__dirname, 'pocetna.html'));
});

app.get('/prijave', function (req, res) {
  pool.query('SELECT * FROM prijave', function (err, redovi) {
    if (err) return res.status(500).json({ greska: 'Greška pri radu s bazom' });
    res.json(redovi);
  });
});

app.listen(8080, 'localhost');
