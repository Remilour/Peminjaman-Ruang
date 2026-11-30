// Daftar jadwal yang sudah dipesan
const jadwalAda = [
  { ruang: "Ruang 101", tanggal: "2026-12-05" },
  { ruang: "Laboratorium 1", tanggal: "2026-12-06" }
];

// Mengecek apakah jadwal baru bentrok dengan jadwal yang sudah ada
function cekBentrok(daftarJadwal, jadwalBaru) {
  return daftarJadwal.some(function (j) {
    return j.ruang === jadwalBaru.ruang && j.tanggal === jadwalBaru.tanggal;
  });
}

// Menampilkan hasil validasi
function validasiJadwal(jadwalBaru) {
  if (cekBentrok(jadwalAda, jadwalBaru)) {
    return "DITOLAK: " + jadwalBaru.ruang + " sudah dipinjam pada " + jadwalBaru.tanggal;
  }
  return "DITERIMA: " + jadwalBaru.ruang + " tersedia pada " + jadwalBaru.tanggal;
}

console.log(validasiJadwal({ ruang: "Ruang 101", tanggal: "2026-12-05" }));
console.log(validasiJadwal({ ruang: "Ruang 202", tanggal: "2026-12-05" }));