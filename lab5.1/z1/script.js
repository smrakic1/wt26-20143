function dodajDva(x) {
  return x + 2;
}

function jednom(callback) {
  let pozvana = false;
  let rezultat;
  return function (...args) {
    if (!pozvana) {
      rezultat = callback(...args);
      pozvana = true;
    }
    return rezultat;
  };
}

console.log(dodajDva(1), dodajDva(2), dodajDva(10));
const jednomFunkcija = jednom(dodajDva);
console.log(jednomFunkcija(4));
console.log(jednomFunkcija(10));
console.log(jednomFunkcija(9001));
