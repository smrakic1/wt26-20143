// a) broj, zatim donja crta, zatim dva ili više znakova
const brojICrta = /^\d+_.{2,}$/;

// b) datum u formatu dd-mm-yyyy (provjerava format i raspone, ne i broj dana u mjesecu)
const datum = /^(0[1-9]|[12]\d|3[01])-(0[1-9]|1[0-2])-\d{4}$/;

['12_ab', '5_xyz1', '12_a', 'ab_cd', '_ab'].forEach(function (s) {
  console.log('a) ' + s + ' -> ' + brojICrta.test(s));
});

['29-12-2026', '01-01-2000', '32-01-2026', '1-1-2026', '10-13-2026', '2026-12-29'].forEach(function (s) {
  console.log('b) ' + s + ' -> ' + datum.test(s));
});
