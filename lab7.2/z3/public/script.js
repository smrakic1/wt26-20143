const dugme = document.getElementById('trazi');
const poruka = document.getElementById('poruka');
const rezultati = document.getElementById('rezultati');

dugme.addEventListener('click', function () {
  const naziv = encodeURIComponent(document.getElementById('naziv').value);
  const kategorija = encodeURIComponent(document.getElementById('kategorija').value);

  poruka.textContent = 'Učitavanje...';
  rezultati.innerHTML = '';
  dugme.disabled = true;

  const ajax = new XMLHttpRequest();
  ajax.onloadend = function () {
    dugme.disabled = false;
    try {
      if (ajax.status !== 200) throw new Error();
      const zapisi = JSON.parse(ajax.responseText);
      poruka.textContent = zapisi.length === 0 ? 'Nema pronađenih rezultata.' : '';
      zapisi.forEach(function (zapis) {
        const stavka = document.createElement('li');
        stavka.textContent = zapis.naziv + ' (' + zapis.kategorija + ')';
        rezultati.appendChild(stavka);
      });
    } catch (e) {
      poruka.textContent = 'Greška pri pretrazi.';
    }
  };
  ajax.open('GET', '/pretraga?naziv=' + naziv + '&kategorija=' + kategorija, true);
  ajax.send();
});
