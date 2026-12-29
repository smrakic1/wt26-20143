const express = require('express');
const path = require('path');

const app = express();
app.use(express.static(path.join(__dirname, 'public')));

app.get('/sala', function (req, res) {
  res.json({ naziv: 'Sala A', vrijednost: Math.floor(Math.random() * 51) });
});

app.get('/oprema', function (req, res) {
  res.json({ naziv: 'Laptopi', vrijednost: Math.floor(Math.random() * 21) });
});

app.listen(8080);
