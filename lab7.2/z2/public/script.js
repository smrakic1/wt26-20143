const dugme = document.getElementById('osvjezi');
let aktivnih = 0;

function dohvati(url, id) {
  const status = document.querySelector('#' + id + ' .status');
  const podaci = document.querySelector('#' + id + ' .podaci');
  status.textContent = 'Učitavanje...';
  aktivnih++;
  dugme.disabled = true;

  const ajax = new XMLHttpRequest();
  // loadend se poziva i nakon uspjeha i nakon greške
  ajax.onloadend = function () {
    try {
      if (ajax.status !== 200) throw new Error();
      const odgovor = JSON.parse(ajax.responseText);
      podaci.textContent = odgovor.naziv + ': ' + odgovor.vrijednost;
      status.textContent = 'Podaci su uspješno dohvaćeni.';
    } catch (e) {
      podaci.textContent = '';
      status.textContent = 'Greška pri dohvaćanju.';
    }
    aktivnih--;
    if (aktivnih === 0) dugme.disabled = false;
  };
  ajax.timeout = 10000;
  ajax.open('GET', url, true);
  ajax.send();
}

dugme.addEventListener('click', function () {
  dohvati('/sala', 'sala');
  dohvati('/oprema', 'oprema');
});
