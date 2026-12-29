const forma = document.getElementById('forma');
const naslov = document.getElementById('naslov');
const opis = document.getElementById('opis');
const kategorija = document.getElementById('kategorija');
const poruka = document.getElementById('poruka');

function posalji(metoda, podaci, callback) {
  const ajax = new XMLHttpRequest();
  ajax.onloadend = function () {
    let odgovor = null;
    try {
      odgovor = JSON.parse(ajax.responseText);
    } catch (e) {}
    if (ajax.status !== 200 || !odgovor) {
      poruka.textContent = 'Greška: ' + ((odgovor && odgovor.poruka) || 'zahtjev nije uspio');
      return;
    }
    callback(odgovor);
  };
  ajax.open(metoda, '/nacrt', true);
  if (podaci) {
    ajax.setRequestHeader('Content-Type', 'application/json');
    ajax.send(JSON.stringify(podaci));
  } else {
    ajax.send();
  }
}

posalji('GET', null, function (odgovor) {
  if (!odgovor.postoji) return;
  naslov.value = odgovor.nacrt.naslov;
  opis.value = odgovor.nacrt.opis;
  kategorija.value = odgovor.nacrt.kategorija;
  poruka.textContent = 'Učitan je sačuvani nacrt.';
});

forma.addEventListener('submit', function (e) { e.preventDefault(); });

document.getElementById('sacuvaj').addEventListener('click', function () {
  posalji('POST', { naslov: naslov.value, opis: opis.value, kategorija: kategorija.value }, function (odgovor) {
    poruka.textContent = odgovor.poruka;
  });
});

document.getElementById('obrisi').addEventListener('click', function () {
  posalji('DELETE', null, function (odgovor) {
    forma.reset();
    poruka.textContent = odgovor.poruka;
  });
});
