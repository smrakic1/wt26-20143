const express = require('express');

const app = express();

// Omogućava JSON i podatke iz HTML forme
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post('/procjena', function (req, res) {
    let naziv = req.body.naziv;
    let trajanje = Number(req.body.trajanje);

    if (!naziv) {
        res.status(400).json({ greska: 'Naziv je obavezan' });
        return;
    }

    // mora biti pozitivan i konačan broj
    if (isNaN(trajanje) || !isFinite(trajanje) || trajanje <= 0) {
        res.status(400).json({ greska: 'Trajanje mora biti pozitivan broj' });
        return;
    }

    // prag: do 60 minuta je kratka, iznad toga duga
    let oznaka;
    if (trajanje <= 60) {
        oznaka = 'kratka';
    } else {
        oznaka = 'duga';
    }

    res.json({ naziv: naziv, oznaka: oznaka });
});

app.listen(8080);