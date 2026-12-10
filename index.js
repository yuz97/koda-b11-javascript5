// 1. membuat flowchart untuk program hitung nilai dengan proses
// - max
// - min
// - average

// 2. membuat program hitung nilai,berdasarkan flowchart

// 1. Nilai Max
const nilaiMax = [10, 70, 30, 40, 80, 67, 78, 90];
let angkaMax = nilaiMax[0];

for (let i = 0; i < nilaiMax.length; i++) {
  if (nilaiMax[i] > angkaMax) {
    angkaMax = nilaiMax[i];
  }
}
console.log(angkaMax);

// 2. Nilai Min
const nilaiMin = [10, 70, 30, 40, 80, 67, 78, 90];
let angkaMin = nilaiMin[0];
for (let i = 0; i < nilaiMin.length; i++) {
  if (nilaiMin[i] < angkaMin) {
    angkaMin = nilaiMin[i];
  }
}

console.log(angkaMin);

// 3. Nilai rata-rata
const nilaiRataRata = [10, 70, 30, 40, 80, 67, 78, 90];
let total = 0;

for (let i = 0; i < nilaiRataRata.length; i++) {
  total = total + nilaiRataRata[i];
}
const res = total / nilaiRataRata.length;
console.log(res);

const profile = {
  fullName: "rudi",
  skills: ["math", "finance"],
};

const { fullName } = profile;

console.log(fullName);
