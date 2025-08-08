// tambahin semua angka nya biar hasilnya 31

const Arr = [1, 2, 3, 4, 10, 11];

const Hasil = (Arr) => {
  let total = 0; // nilai awal
  for (let i = 0; i < Arr.length; i++) {
    total = total + Arr[i]; // penjumlahan biasa
  }
  return total;
};

let hasilAkhir = Hasil(Arr);

document.writeln("Hasil penjumlahan: " + hasilAkhir);
