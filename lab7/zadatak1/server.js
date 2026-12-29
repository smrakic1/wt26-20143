const express = require('express');
const fs = require('fs');

const app = express();

app.use(express.urlencoded({ extended: true }));

// GET /unos -> prikaži formu
app.get('/unos', function (req, res) {
    res.sendFile(__dirname + '/forma.html');
});

// POST / -> upiši u imenik i prikaži tabelu
app.post('/', function (req, res) {
    let t = req.body;
    let novaLinija = t.ime + ',' + t.prezime + ',' + t.adresa + ',' + t.broj_telefona;

    fs.appendFileSync('imenik.txt', novaLinija + '\n');

    let sadrzaj = fs.readFileSync('imenik.txt', 'utf8');
    let linije = sadrzaj.split('\n');

    let tabela = '<table border="1">';
    tabela += '<tr><th>Ime</th><th>Prezime</th><th>Adresa</th><th>Broj telefona</th></tr>';

    for (let i = 0; i < linije.length; i++) {
        if (linije[i] === '') continue;
        let polja = linije[i].split(',');
        tabela += '<tr>';
        for (let j = 0; j < polja.length; j++) {
            tabela += '<td>' + polja[j] + '</td>';
        }
        tabela += '</tr>';
    }

    tabela += '</table>';

    res.send(tabela);
});

app.listen(8080);