const express = require('express');
const session = require('express-session');
const path = require('path');

const app = express();
const kategorije = ['Sport', 'Kultura', 'Edukacija', 'Volontiranje'];

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: 'neka tajna sifra',
  resave: false,
  saveUninitialized: false
}));

app.get('/', function (req, res) {
  res.render('prijedlog', { kategorije: kategorije });
});

app.get('/nacrt', function (req, res) {
  if (!req.session.nacrt) {
    res.json({ postoji: false, poruka: 'Nema sačuvanih podataka' });
    return;
  }
  res.json({ postoji: true, nacrt: req.session.nacrt });
});

app.post('/nacrt', function (req, res) {
  const tijelo = req.body || {};
  if (!kategorije.includes(tijelo.kategorija)) {
    res.status(400).json({ poruka: 'Neispravna kategorija' });
    return;
  }
  // nacrt smije biti nepotpun, pa naslov i opis nisu obavezni
  req.session.nacrt = {
    naslov: String(tijelo.naslov || ''),
    opis: String(tijelo.opis || ''),
    kategorija: tijelo.kategorija
  };
  res.json({ poruka: 'Nacrt je sačuvan' });
});

app.delete('/nacrt', function (req, res) {
  delete req.session.nacrt;
  res.json({ poruka: 'Nacrt je obrisan' });
});

app.listen(3000);
