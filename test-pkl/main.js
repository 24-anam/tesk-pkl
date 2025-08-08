// mirip sama looping yaa

const Data = [1000000001, 1000000002, 1000000003, 1000000004, 1000000005];
const Data2 = [10000000012, 10000000023, 10000000034, 10000000045, 10000000055];

const Hasill = (Data) => {
  let total = 0;
  for (let i = 0; i < Data.length; i++) {
    total = total + Data[i];
  }
  return total;
};

// Tampilkan hasil penjumlahan
document.writeln("Hasil Data: " + Hasill(Data) + "<br>");
document.writeln("Hasil Data2: " + Hasill(Data2));

// di tambahin aja biar hasilnya 13

const A = 5;
const B = 8;

const Hasil = (A, B) => {
  return A + B;
};

let total = Hasil(A, B);

document.writeln("Hasilnya adalah: " + total);

// tambahin semua angka nya biar hasilnya 31

const Arr = [1, 2, 3, 4, 10, 11];

const Hasilll = (Arr) => {
  let total = 0; // nilai awal
  for (let i = 0; i < Arr.length; i++) {
    total = total + Arr[i]; // penjumlahan biasa
  }
  return total;
};

let hasilAkhir = Hasilll(Arr);

document.writeln("Hasil penjumlahan: " + hasilAkhir);

// Reno dan Yudha bermain basket. Pertandingan terdiri dari 3 babak, dan di setiap babak mereka mencetak poin masing-masing

// peraturan:
// Jika poin Reno di suatu babak lebih besar dari Yudha, Reno mendapat 1 poin kemenangan
// Jika poin Yudha di suatu babak lebih besar dari Reno, Yudha mendapat 1 poin kemenangan
// Jika poin mereka sama di suatu babak, tidak ada yang mendapat poin kemenangan.

const Reno = [10, 15, 45];
const Yudha = [4, 15, 42];

const HasilPertandingan = (Reno, Yudha) => {
  let poinReno = 0;
  let poinYudha = 0;

  for (let i = 0; i < 3; i++) {
    if (Reno[i] > Yudha[i]) {
      poinReno = poinReno + 1;
    } else if (Yudha[i] > Reno[i]) {
      poinYudha = poinYudha + 1;
    }
    // kalau sama, tidak melakukan apa-apa
  }

  return "Skor akhir: Reno " + poinReno + " - Yudha " + poinYudha;
};

document.writeln(HasilPertandingan(Reno, Yudha));
