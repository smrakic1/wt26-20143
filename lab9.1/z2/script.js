// grupe: 1 = slova sa zagradom i crticom, 2 = prve dvije cifre, 3 = zadnje dvije, 4 = ]
const oznaka = /(\[[A-Z]{3}-)(\d{2})(\d{2})(\])/g;

function maskirajSve(tekst) {
  return tekst.replace(oznaka, '$1****$4');
}

function maskirajPrveDvije(tekst) {
  return tekst.replace(oznaka, '$1**$3$4');
}

const biljeska = 'Nalog [ABC-1234] i [XYZ-9876] su otvoreni, a [ab-12] i [ABCD-1234] nisu oznake.';

console.log(biljeska);
console.log(maskirajSve(biljeska));
console.log(maskirajPrveDvije(biljeska));
