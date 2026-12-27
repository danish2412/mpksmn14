// Membuat foto; kalau file belum ada, tampil nama filenya
function buatFoto(file, alt) {
  const kotak = document.createElement("div");
  kotak.className = "foto";
  const img = document.createElement("img");
  img.src = "images/" + file;
  img.alt = alt;
  img.onerror = () => { kotak.textContent = file; };
  kotak.append(img);
  return kotak;
}

function teks(tag, isi) {
  const el = document.createElement(tag);
  el.textContent = isi;
  return el;
}

pengurus.forEach(tingkat => {
  const baris = document.createElement("div");
  baris.className = "tingkat" + (tingkat.length > 1 ? " cabang" : "");
  tingkat.forEach(o => {
    const orang = document.createElement("figure");
    orang.append(buatFoto(o.foto, o.nama), teks("strong", o.nama), teks("span", o.jabatan));
    baris.append(orang);
  });
  document.getElementById("bagan").append(baris);
});

events.forEach(e => {
  const item = document.createElement("article");
  const isi = document.createElement("div");
  isi.append(teks("h3", e.judul), teks("time", e.tanggal), teks("p", e.info));
  item.append(buatFoto(e.foto, e.judul), isi);
  document.getElementById("daftar-event").append(item);
});

function tampilBuku(kata = "") {
  const tbody = document.getElementById("isi-buku");
  tbody.textContent = "";
  const hasil = bukuHitam.filter(s =>
    (s.inisial + " " + s.kelas).toLowerCase().includes(kata.toLowerCase()));
  hasil.forEach(s => {
    const tr = document.createElement("tr");
    [s.inisial, s.kelas, s.pelanggaran, s.status].forEach(v => tr.append(teks("td", v)));
    tbody.append(tr);
  });
  if (!hasil.length) {
    const td = teks("td", "Tidak ada catatan yang cocok.");
    td.colSpan = 4;
    const tr = document.createElement("tr");
    tr.append(td);
    tbody.append(tr);
  }
}
document.getElementById("cari").addEventListener("input", e => tampilBuku(e.target.value));
tampilBuku();
