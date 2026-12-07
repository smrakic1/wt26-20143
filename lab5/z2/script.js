
function napraviProfilStari() {
  let profil = { naziv: "Početni" };
  return {
    pregled: function () { return profil; },
    postaviNaziv: function (n) { profil.naziv = n; }
  };
}


function napraviProfil() {
  let profil = { naziv: "Početni", godina: 1 };
  return {
    pregled: function () {
      return { naziv: profil.naziv, godina: profil.godina };
    },
    postaviNaziv: function (n) { profil.naziv = n; }
  };
}

const stari = napraviProfilStari();
const a = stari.pregled();
a.naziv = "Izmijenjeno izvana";
console.log(stari.pregled().naziv);

const novi = napraviProfil();
const b = novi.pregled();
b.naziv = "Izmijenjeno izvana";
console.log(novi.pregled());
novi.postaviNaziv("Novi naziv");
console.log(novi.pregled());
