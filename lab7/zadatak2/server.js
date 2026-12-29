const express = require('express');

const app = express();

const ponude = [
    { id: 1, naziv: 'Laptop', cijena: 1500 },
    { id: 2, naziv: 'Monitor', cijena: 400 },
    { id: 3, naziv: 'Tastatura', cijena: 80 },
    { id: 4, naziv: 'Miš', cijena: 40 }
];

// Izvještaj ide PRIJE rute sa :id
app.get('/ponude/izvjestaj', function (req, res) {
    let ukupno = 0;
    for (let i = 0; i < ponude.length; i++) {
        ukupno += ponude[i].cijena;
    }

    res.json({
        brojPonuda: ponude.length,
        ukupnaVrijednost: ukupno
    });
});

// Jedna ponuda po id-u
app.get('/ponude/:id', function (req, res) {
    let id = Number(req.params.id);

    for (let i = 0; i < ponude.length; i++) {
        if (ponude[i].id === id) {
            res.json(ponude[i]);
            return;
        }
    }

    res.status(404).json({ greska: 'Ponuda nije pronađena' });
});

app.listen(8080);
