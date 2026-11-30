// Membuat pesan notifikasi sesuai status pengajuan
function kirimNotifikasi(nama, ruang, tanggal, status) {
  return "Halo " + nama + ", pengajuan peminjaman " + ruang +
         " pada " + tanggal + " berstatus: " + status + ".";
}

console.log(kirimNotifikasi("Ade Aulia Rahman", "Ruang 101", "2026-12-05", "DISETUJUI"));
console.log(kirimNotifikasi("Ade Aulia Rahman", "Ruang 202", "2026-12-05", "DITOLAK"));