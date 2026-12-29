const linkovi = document.querySelectorAll('nav a');
const sadrzaj = document.getElementById('sadrzaj');
let posljednji = null;

linkovi.forEach(function (link) {
  link.addEventListener('click', function (e) {
    e.preventDefault(); // bez ovoga bi se stranica ponovo učitala
    linkovi.forEach(function (l) { l.classList.remove('aktivna'); });
    link.classList.add('aktivna');

    if (posljednji) posljednji.abort();
    const ajax = new XMLHttpRequest();
    posljednji = ajax;
    ajax.onload = function () {
      if (ajax.status === 200) {
        sadrzaj.innerHTML = ajax.responseText;
      } else {
        sadrzaj.textContent = 'Greška: ' + ajax.status;
      }
    };
    ajax.onerror = function () {
      sadrzaj.textContent = 'Greška pri učitavanju.';
    };
    ajax.open('GET', link.getAttribute('href'), true);
    ajax.send();
  });
});
