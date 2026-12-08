function napraviResurs(pocetnaKolicina) {
  if (!Number.isFinite(pocetnaKolicina) || pocetnaKolicina < 0) {
    throw new Error("Početna količina mora biti nenegativan broj");
  }
  let stanje = pocetnaKolicina;
  return {
    potrosi: function (kolicina) {
      if (!Number.isFinite(kolicina) || kolicina < 0 || kolicina > stanje) {
        return false;
      }
      stanje -= kolicina;
      return true;
    },
    preostalo: function () {
      return stanje;
    }
  };
}

const minute = napraviResurs(100);
const papir = napraviResurs(50);
console.log(minute.potrosi(30), minute.preostalo());
console.log(papir.preostalo());
console.log(papir.potrosi(60), papir.preostalo());
console.log(papir.potrosi(-5), papir.preostalo());
console.log(papir.potrosi(50), papir.preostalo());
console.log(minute.preostalo());
