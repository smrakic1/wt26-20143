const poruka = document.getElementById('poruka');
const ajax = new XMLHttpRequest();

ajax.onloadend = function () {
  if (ajax.status !== 200) {
    poruka.textContent = 'Greška pri dohvaćanju prijava.';
    return;
  }
  const prijave = JSON.parse(ajax.responseText);
  poruka.textContent = prijave.length === 0 ? 'Nema prijava.' : '';
  prijave.forEach(function (p) {
    const stavka = document.createElement('li');
    stavka.textContent = p.id + ': ' + p.naziv;
    document.getElementById('lista').appendChild(stavka);
  });
};
ajax.open('GET', '/prijave', true);
ajax.send();
