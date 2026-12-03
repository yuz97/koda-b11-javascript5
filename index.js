// 1. membuat flowchart untuk program hitung nilai dengan proses
// - max
// - min
// - average

// 2. membuat program hitung nilai,berdasarkan flowchart

// 1. Nilai Max
const angka = [10, 70, 30, 40, 80, 67, 78, 90];
let angkaMax = angka[0];

for (let i = 0; i < angka.length; i++) {
  if (angka[i] > angkaMax) {
    angkaMax = angka[i];
  }
}
console.log(angkaMax);

// 2. Nilai Min
const angka2 = [10, 70, 30, 40, 80, 67, 78, 90];
let angkaMin = angka2[0];
for (let i = 0; i < angka2.length; i++) {
  if (angka[i] < angkaMin) {
    angkaMin = angka[i];
  }
}

console.log(angkaMin);

// 3. Nilai rata-rata
const angka3 = [10, 70, 30, 40, 80, 67, 78, 90];
let total = 0;

for (let i = 0; i < angka3.length; i++) {
  total = total + angka3[i];
}
const res = total / angka3.length;
console.log(res);
