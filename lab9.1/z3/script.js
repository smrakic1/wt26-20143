// cijeli unos mora biti HH:MM
const tacnoVrijeme = /^([01]\d|2[0-3]):[0-5]\d$/;
// u tekstu: oznaka mora biti između razmaka ili na početku/kraju
const vrijemeUTekstu = /(?<!\S)([01]\d|2[0-3]):[0-5]\d(?!\S)/g;

document.getElementById('provjeri').addEventListener('click', function () {
  const pocetak = document.getElementById('pocetak').value;
  const recenica = document.getElementById('recenica').value;
  const lista = document.getElementById('oznake');

  document.getElementById('rezultat').textContent = tacnoVrijeme.test(pocetak)
    ? 'Vrijeme početka je ispravno.'
    : 'Vrijeme početka nije ispravno.';

  lista.innerHTML = '';
  const pronadjene = recenica.match(vrijemeUTekstu) || [];
  if (pronadjene.length === 0) {
    pronadjene.push('Nema ispravnih oznaka.');
  }
  pronadjene.forEach(function (vrijeme) {
    const stavka = document.createElement('li');
    stavka.textContent = vrijeme;
    lista.appendChild(stavka);
  });
});
