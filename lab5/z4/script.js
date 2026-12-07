let brojacModul = (function () {
  let brojac = 0;
  return {
    dodaj: function () {
      brojac += 1;
      return brojac;
    },
    resetuj: function () {
      brojac = 0;
    }
  };
})();

console.log(brojacModul.dodaj());
console.log(brojacModul.dodaj());
brojacModul.resetuj();
console.log(brojacModul.dodaj());
