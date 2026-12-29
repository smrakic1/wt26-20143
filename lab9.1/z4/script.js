// Pretvara jednostavne (neugniježđene) for petlje u while petlje.
// Grupe: 1 = uvlaka, 2 = inicijalizacija, 3 = uslov, 4 = korak, 5 = tijelo
// Tijelo smije sadržavati jedan nivo blokova (npr. if unutar petlje).
// \} u formatnim stringovima nije problem dok su zagrade uparene.
const forPetlja = /^([ \t]*)for\s*\(([^;]*);([^;]*);((?:[^()]|\([^()]*\))*)\)\s*\{((?:[^{}]|\{[^{}]*\})*)\}/gm;

function forUWhile(kod) {
  return kod.replace(forPetlja, function (sve, uvlaka, init, uslov, korak, tijelo) {
    init = init.trim();
    uslov = uslov.trim() || '1';
    korak = korak.trim();
    tijelo = tijelo.replace(/\s+$/, '');
    const uvlakaTijela = (tijelo.match(/\n([ \t]+)\S/) || [null, uvlaka + '    '])[1];

    let rezultat = '';
    if (init) rezultat += uvlaka + init + ';\n';
    rezultat += uvlaka + 'while (' + uslov + ') {' + tijelo + '\n';
    if (korak) rezultat += uvlakaTijela + korak + ';\n';
    return rezultat + uvlaka + '}';
  });
}

const primjer = `#include <stdio.h>
int main() {
    int i,x;
    scanf("%d", &x);
    for (i=1; i<=10; i++) {
        printf("%d %d\\n", i, pow(x,i));
    }
    return 0;
}`;

console.log(forUWhile(primjer));
