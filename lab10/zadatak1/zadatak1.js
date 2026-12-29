const express = require('express');
const Sequelize = require('sequelize');
const sequelize = require('../baza');

const Op = Sequelize.Op;
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const Artikal = sequelize.define('artikal', {
  naziv: { type: Sequelize.STRING(100), allowNull: false },
  kolicina: { type: Sequelize.INTEGER.UNSIGNED, allowNull: false, validate: { min: 0 } }
}, {
  tableName: 'artikli',
  timestamps: false
});

function pozitivanCijeli(vrijednost) {
  if (typeof vrijednost !== 'number' && typeof vrijednost !== 'string') return null;
  if (!/^[1-9]\d*$/.test(String(vrijednost))) return null;
  const broj = Number(vrijednost);
  return Number.isSafeInteger(broj) ? broj : null;
}

function greskaBaze(res) {
  res.status(500).json({ greska: 'Greška pri radu s bazom' });
}

app.get('/artikli/:id', async function (req, res) {
  const id = pozitivanCijeli(req.params.id);
  if (id === null) {
    return res.status(400).json({ greska: 'Neispravan identifikator' });
  }
  try {
    const artikal = await Artikal.findByPk(id);
    if (!artikal) return res.status(404).json({ greska: 'Artikal ne postoji' });
    res.json(artikal);
  } catch (err) {
    greskaBaze(res);
  }
});

app.post('/izdaj', async function (req, res) {
  const tijelo = req.body || {};
  const id = pozitivanCijeli(tijelo.id);
  const kolicina = pozitivanCijeli(tijelo.kolicina);
  if (id === null) {
    return res.status(400).json({ greska: 'Neispravan identifikator' });
  }
  if (kolicina === null) {
    return res.status(400).json({ greska: 'Količina mora biti pozitivan cijeli broj' });
  }
  try {
    const artikal = await Artikal.findByPk(id);
    if (!artikal) return res.status(404).json({ greska: 'Artikal ne postoji' });

    // provjera stanja i umanjenje u jednom upitu (kolicina je već provjereni broj)
    const [izmijenjeno] = await Artikal.update(
      { kolicina: sequelize.literal('kolicina - ' + kolicina) },
      { where: { id: id, kolicina: { [Op.gte]: kolicina } } }
    );
    if (izmijenjeno === 0) {
      return res.status(409).json({ greska: 'Nedovoljno stanje na zalihama' });
    }
    res.json({ poruka: 'Artikal je izdat', id: id, izdato: kolicina });
  } catch (err) {
    greskaBaze(res);
  }
});

async function pokreni() {
  await sequelize.sync();
  if (await Artikal.count() === 0) {
    await Artikal.bulkCreate([
      { naziv: 'Olovka', kolicina: 100 },
      { naziv: 'Sveska', kolicina: 25 },
      { naziv: 'Marker', kolicina: 8 },
      { naziv: 'Klamerica', kolicina: 0 }
    ]);
  }
  app.listen(8080, function () {
    console.log('Server radi na http://localhost:8080/artikli/1');
  });
}

pokreni().catch(function (err) {
  console.error('Pokretanje nije uspjelo:', err.message);
});
