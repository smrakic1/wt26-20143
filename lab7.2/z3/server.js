const express = require('express');
const path = require('path');

const app = express();
app.use(express.static(path.join(__dirname, 'public')));

const katalog = [
  { naziv: 'Laptop', kategorija: 'Elektronika' },
  { naziv: 'Monitor', kategorija: 'Elektronika' },
  { naziv: 'Tastatura', kategorija: 'Elektronika' },
  { naziv: 'Radni stol', kategorija: 'Namještaj' },
  { naziv: 'Stolica', kategorija: 'Namještaj' },
  { naziv: 'Polica', kategorija: 'Namještaj' },
  { naziv: 'Sveska', kategorija: 'Kancelarija' },
  { naziv: 'Hemijska olovka', kategorija: 'Kancelarija' },
  { naziv: 'Stolna lampa', kategorija: 'Elektronika' }
];

app.get('/pretraga', function (req, res) {
  const naziv = String(req.query.naziv || '').trim().toLowerCase();
  const kategorija = String(req.query.kategorija || 'Sve');

  res.json(katalog.filter(function (zapis) {
    return zapis.naziv.toLowerCase().includes(naziv) &&
      (kategorija === 'Sve' || zapis.kategorija === kategorija);
  }));
});

app.listen(8080);
