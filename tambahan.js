// =========================================================================
// 1. BAGIAN WARNA TEMA (Soft Pink + Sage Green — gampang diubah di sini)
// =========================================================================
const warnaTema = {
  // Latar lembut (perpaduan cream, soft pink & mist sage)
  latarPembuka: "linear-gradient(180deg, #fff8f3 0%, #f8dce6 56%, #e3ede5 100%)",
  latarKejutan: "linear-gradient(180deg, #f9e4ec 0%, #f4f8f5 52%, #dce9df 100%)",

  // Pink (aksen romantis)
  pinkMuda: "#fadce6",
  pinkSedang: "#f0a9c0",
  pinkTua: "#d6688e",
  pinkGelap: "#b94c73",

  // Sage Green (penyeimbang biar tidak pink semua)
  sageMuda: "#d9e6dc",
  sageSedang: "#7f9d87",
  sageTua: "#5f7b67",
  sageGelap: "#3d5243",

  // Netral & teks
  kertas: "#fffdf9",
  teksUtama: "#3f5346",
  teksLembut: "#5e7064"
};

// =========================================================================
// 2. DATA KONTEN (Boleh kamu ubah sesukamu)
// =========================================================================
const foto = [
  { file: "foto1.jpg", cerita: "Senyum favoritku" },
  { file: "foto2.jpg", cerita: "Hari yang seru" },
  { file: "foto3.jpg", cerita: "Kita banget" },
  { file: "foto4.jpg", cerita: "Mau diulang lagi" }
];

const momen = [
  { tanggal: "13 April 2025", judul: "Kita jadian", isi: "Hari pertama cerita kita dimulai." },
  { tanggal: "Ganti tanggal", judul: "Kencan pertama", isi: "Tulis ceritanya di sini." },
  { tanggal: "Ganti tanggal", judul: "Momen paling lucu", isi: "Tulis ceritanya di sini." },
  { tanggal: "25 Desember 2026", judul: "Ulang tahunmu", isi: "Dan aku masih di sini buat kamu." }
];

// "benar" = urutan jawaban yang benar, dihitung dari 0
const soal = [
  { tanya: "Kapan kita jadian?", pilihan: ["13 April 2025", "13 Mei 2025", "3 April 2025"], benar: 0 },
  { tanya: "Siapa yang paling sering kangen?", pilihan: ["Kamu", "Aku", "Dua-duanya"], benar: 2 },
  { tanya: "Siapa yang paling aku sayang?", pilihan: ["Bebeeyy", "Kasur", "Mie instan"], benar: 0 }
];

const pesanTerakhir = "Makasih sudah baca sampai sini. Hadiah terbaikku itu kamu. Selamat ulang tahun, Bebeeyy 🤍";

const ceritaWeb = [
  "Awalnya aku cuma pengen kasih kejutan yang beda buat ulang tahunmu.",
  "Masalahnya, aku belum pernah ngoding website sama sekali. Jadi aku belajar pelan-pelan, sambil tanya-tanya ke AI.",
  "Sempat bingung bikin folder, halamannya putih terus, tombolnya juga pernah hilang. Tapi aku lanjut, soalnya ini buat kamu.",
  "Kata sandinya tanggal jadian kita. Hujan bunganya terinspirasi dari buket warna-warni, dan lagunya Hannah Montana dari Rex Orange County.",
  "Mungkin belum sempurna, tapi semuanya kubuat sambil mikirin kamu. 🤍"
];

const catatanKecil = [
  "Aku suka cara kamu ketawa.",
  "Kalau capek, istirahat ya. Aku temenin.",
  "Makasih sudah sabar sama aku.",
  "Kamu cantik, bahkan pas lagi ngambek.",
  "Aku bangga sama kamu.",
  "Semoga tahun ini banyak hal baik buat kamu."
];

// Pengaturan musik MP3 lokal
const judulLagu = "Hannah Montana";
const artisLagu = "rex orange county";
const daftarFileLagu = [
  "Hannah_Montana-320.mp3",
  "lagu.mp3",
  "assets/music/Hannah_Montana-320.mp3",
  "assets/music/lagu.mp3",
  "Hannah_Montana-320.mp3.mp3",
  "lagu.mp3.mp3"
];

// =========================================================================
// 3. WARNA ULANG ELEMEN LAMA DARI index.html (Struktur tetap sama)
// =========================================================================
const gayaWarna = document.createElement("style");
gayaWarna.textContent = `
  :root {
    --pink-muda: ${warnaTema.pinkMuda};
    --pink-sedang: ${warnaTema.pinkSedang};
    --pink-tua: ${warnaTema.pinkTua};
    --pink-gelap: ${warnaTema.pinkGelap};
    --sage-muda: ${warnaTema.sageMuda};
    --sage-sedang: ${warnaTema.sageSedang};
    --sage-tua: ${warnaTema.sageTua};
    --sage-gelap: ${warnaTema.sageGelap};
    --kertas: ${warnaTema.kertas};
    --teks-utama: ${warnaTema.teksUtama};
    --teks-lembut: ${warnaTema.teksLembut};
  }

  /* Halaman pembuka & layar kejutan */
  body {
    background: ${warnaTema.latarPembuka};
    color: var(--teks-utama);
  }
  #kejutan {
    background: ${warnaTema.latarKejutan};
    color: var(--teks-utama);
    padding-bottom: 108px;
  }

  /* Input & tombol utama (sage green agar seimbang dengan aksen pink) */
  input {
    border: 2px solid #9ab3a0;
    background: var(--kertas);
    color: var(--teks-utama);
  }
  input:focus {
    border-color: var(--pink-tua);
  }
  button {
    background: var(--sage-tua);
    color: var(--kertas);
    transition: background-color 0.2s ease, transform 0.15s ease;
  }
  button:hover {
    background: var(--sage-gelap);
  }
  #pesan {
    color: var(--pink-gelap);
  }

  /* Kue ulang tahun: selang-seling pink & sage */
  .tingkat {
    border-top-color: var(--kertas);
    box-shadow: 0 8px 14px rgba(61, 82, 67, 0.18);
  }
  .atas { background: var(--pink-sedang); }
  .tengah { background: #93b09b; }
  .bawah { background: var(--pink-tua); }
  .lilin span {
    background: repeating-linear-gradient(45deg, #fffdf9 0 6px, var(--sage-tua) 6px 10px);
  }

  /* Amplop utama & surat */
  .catatan {
    color: var(--sage-tua);
  }
  #amplop {
    background: #eab1c5;
    box-shadow: 0 10px 24px rgba(61, 82, 67, 0.2);
  }
  .depan { background: #f6d2df; }
  .tutup { background: #d893ac; }
  #segel { background: none; }
  #segel:hover { background: none; }
  #segel svg {
    fill: var(--pink-tua);
    stroke: var(--kertas);
  }
  #surat {
    background: var(--kertas);
    border: 1.5px solid var(--sage-muda);
    color: var(--teks-utama);
    box-shadow: 0 10px 24px rgba(61, 82, 67, 0.15);
  }
`;
document.head.appendChild(gayaWarna);

// =========================================================================
// 4. MESIN WEBSITE (Galeri, Timeline, Kuis, Halaman & Hujan Bunga)
// =========================================================================
const gaya = document.createElement("style");
gaya.textContent = `
  .bagian { width: 100%; max-width: 380px; margin-top: 56px; }
  .bagian h3 { color: var(--sage-gelap); }
  .galeri { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .bagian .polaroid {
    width: 100%;
    height: auto;
    padding: 8px;
    border-radius: 6px;
    border: 1px solid var(--sage-muda);
    background: var(--kertas);
    color: var(--teks-utama);
    box-shadow: 0 8px 18px rgba(61, 82, 67, 0.16);
  }
  .bagian .polaroid:hover { background: #fff9fb; }
  .polaroid:nth-child(odd) { transform: rotate(-2deg); }
  .polaroid:nth-child(even) { transform: rotate(2deg); }
  .polaroid img, .polaroid .kosong {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
    border-radius: 4px;
    background: var(--pink-muda);
    font-size: 2rem;
  }
  .polaroid:nth-child(even) .kosong { background: var(--sage-muda); }
  .polaroid span { display: block; margin-top: 8px; font-size: 0.85rem; }

  /* Tampilan perbesar foto */
  #besar {
    position: fixed;
    inset: 0;
    z-index: 50;
    display: none;
    align-items: center;
    justify-content: center;
    padding: 20px;
    background: rgba(45, 62, 50, 0.88);
  }
  #besar img {
    max-width: 92%;
    max-height: 85%;
    border: 8px solid var(--kertas);
    border-radius: 6px;
  }

  /* Timeline */
  .garis {
    text-align: left;
    border-left: 3px solid var(--sage-sedang);
    padding-left: 18px;
  }
  .garis small { color: var(--pink-gelap); font-weight: bold; }
  .garis h4 { margin: 4px 0; color: var(--sage-gelap); }
  .garis p { margin: 0 0 22px; color: var(--teks-lembut); line-height: 1.5; }

  /* Tombol di dalam bagian (kuis, dll) */
  .bagian button {
    width: 100%;
    height: auto;
    min-height: 48px;
    margin-top: 10px;
    padding: 10px 14px;
    background: var(--sage-tua);
    color: var(--kertas);
  }
  .bagian button:hover {
    background: var(--pink-tua);
  }
`;
document.head.appendChild(gaya);

const kejutan = document.getElementById("kejutan");

function buat(tag, teks, induk, kelas) {
  const el = document.createElement(tag);
  el.textContent = teks;
  if (kelas) el.className = kelas;
  induk.appendChild(el);
  return el;
}

function bagianBaru(judul) {
  const bagian = buat("div", "", kejutan, "bagian");
  if (judul) buat("h3", judul, bagian);
  return bagian;
}

// Galeri foto
const layarBesar = buat("div", "", document.body);
layarBesar.id = "besar";
const fotoBesar = buat("img", "", layarBesar);
layarBesar.onclick = function () { layarBesar.style.display = "none"; };

const galeri = buat("div", "", bagianBaru("Kenangan kita 📸"), "galeri");
foto.forEach(function (f) {
  const kartu = buat("button", "", galeri, "polaroid");
  const gambar = buat("img", "", kartu);
  gambar.alt = f.cerita;
  gambar.onerror = function () {
    const kosong = document.createElement("div");
    kosong.className = "kosong";
    kosong.textContent = "🌸";
    gambar.replaceWith(kosong);
  };
  gambar.src = f.file;
  buat("span", f.cerita, kartu);
  kartu.onclick = function () {
    if (!kartu.querySelector("img")) return;
    fotoBesar.src = f.file;
    layarBesar.style.display = "flex";
  };
});

// Timeline
const garis = buat("div", "", bagianBaru("Perjalanan kita 🌷"), "garis");
momen.forEach(function (m) {
  buat("small", m.tanggal, garis);
  buat("h4", m.judul, garis);
  buat("p", m.isi, garis);
});

// Kuis
const kuis = buat("div", "", bagianBaru("Kuis cinta 💘"));
let nomor = 0;
let skor = 0;

function tampilkanSoal() {
  kuis.textContent = "";
  if (nomor === soal.length) {
    buat("p", "Skor kamu " + skor + " dari " + soal.length + (skor === soal.length ? ". Sempurna! 🥰" : ". Coba lagi, yaa 🥺"), kuis);
    buat("button", "Ulangi kuis", kuis).onclick = function () { nomor = 0; skor = 0; tampilkanSoal(); };
    return;
  }
  buat("p", soal[nomor].tanya, kuis);
  soal[nomor].pilihan.forEach(function (teks, i) {
    buat("button", teks, kuis).onclick = function () {
      if (i === soal[nomor].benar) skor++;
      nomor++;
      tampilkanSoal();
    };
  });
}
tampilkanSoal();

// Kejutan terakhir
const akhir = bagianBaru("");
const tombolAkhir = buat("button", "Satu lagi buat kamu 💌", akhir);

// ====== HALAMAN DAN ANIMASI ======
const gayaHalaman = document.createElement("style");
gayaHalaman.textContent = `
  .halaman {
    display: none;
    flex-direction: column;
    align-items: center;
    width: 100%;
    max-width: 420px;
    flex-shrink: 0;
    animation: masuk 0.8s ease-out;
    position: relative;
    z-index: 1;
  }
  .halaman.aktif { display: flex; }
  .halaman .bagian { margin-top: 0; }
  .halaman > button {
    height: auto;
    min-height: 50px;
    flex-shrink: 0;
    margin: 24px 0;
    background: var(--sage-tua);
    color: var(--kertas);
  }
  .halaman > button:hover { background: var(--sage-gelap); }
  @keyframes masuk {
    from { opacity: 0; transform: translateX(80px) scale(0.9); }
  }
`;
document.head.appendChild(gayaHalaman);

// 1. Kelompokkan isi tiap halaman
const lagu = document.getElementById("lagu");
const bagianLain = Array.from(kejutan.querySelectorAll(":scope > .bagian"));
const bagianSurat = Array.from(kejutan.children).filter(function (el) {
  return el !== lagu && !el.classList.contains("bagian");
});
const isiHalaman = [bagianSurat].concat(bagianLain.map(function (b) { return [b]; }));

// 2. Buat halamannya
const halaman = isiHalaman.map(function (isi) {
  const kotak = document.createElement("div");
  kotak.className = "halaman";
  isi.forEach(function (el) { kotak.appendChild(el); });
  kejutan.insertBefore(kotak, lagu);
  return kotak;
});

// 3. Tombol pindah halaman
halaman.forEach(function (kotak, i) {
  const terakhir = i === halaman.length - 1;
  buat("button", terakhir ? "Baca dari awal 💌" : "Lanjut", kotak).onclick = function () {
    bukaHalaman(terakhir ? 0 : i + 1);
    taburBunga();
  };
});

let halamanToples = null;
let nyalakanFisikaMiniNotes = function () {};
let matikanFisikaMiniNotes = function () {};

function bukaHalaman(nomorHalaman) {
  halaman.forEach(function (kotak, i) {
    kotak.classList.toggle("aktif", i === nomorHalaman);
  });
  kejutan.scrollTop = 0;

  // Nyalakan hujan bunga hanya di halaman terakhir
  const diAkhir = nomorHalaman === halaman.length - 1;
  hujanBelakang.style.display = diAkhir ? "block" : "none";

  // Jalankan fisika botol hanya saat halaman Mini Notes aktif
  if (halamanToples && halaman[nomorHalaman] === halamanToples) {
    nyalakanFisikaMiniNotes();
  } else {
    matikanFisikaMiniNotes();
  }
}

// 4. Bunga kecil setiap ganti halaman
function taburBunga() {
  if (halaman[halaman.length - 1].classList.contains("aktif")) return;
  for (let i = 0; i < 30; i++) {
    const bunga = buatBunga(i);
    bunga.style.left = Math.random() * 100 + "vw";
    bunga.style.top = "-60px";
    bunga.animate(
      [{ transform: "translateY(0)" }, { transform: "translateY(" + (window.innerHeight + 120) + "px) rotate(360deg)" }],
      { duration: 1500 + Math.random() * 1500, fill: "both" }
    ).onfinish = function () { bunga.remove(); };
  }
}

// ====== HUJAN BUNGA DI HALAMAN TERAKHIR (di belakang tulisan) ======
const gayaHujan = document.createElement("style");
gayaHujan.textContent = `
  #hujanBelakang { position: fixed; inset: 0; z-index: 0; display: none; overflow: hidden; pointer-events: none; }
  #hujanBelakang span { position: absolute; top: -60px; }
  .kartu-akhir {
    background: rgba(255, 253, 249, 0.92);
    border: 1.5px solid var(--sage-muda);
    border-radius: 16px;
    padding: 20px 16px;
    box-sizing: border-box;
    box-shadow: 0 10px 24px rgba(61, 82, 67, 0.14);
  }
`;
document.head.appendChild(gayaHujan);

const hujanBelakang = buat("div", "", kejutan);
hujanBelakang.id = "hujanBelakang";
akhir.classList.add("kartu-akhir");

for (let i = 0; i < 60; i++) {
  const bunga = buat("span", jenis[i % jenis.length], hujanBelakang);
  bunga.style.left = Math.random() * 100 + "%";
  bunga.style.fontSize = 20 + Math.random() * 30 + "px";
  bunga.animate(
    [{ transform: "translateY(0)" }, { transform: "translateY(" + (window.innerHeight + 120) + "px) rotate(360deg)" }],
    { duration: 4000 + Math.random() * 4000, delay: -Math.random() * 8000, iterations: Infinity }
  );
}

// ====== CERITA DI BALIK WEBSITE (amplop sage + segel pink) ======
const gayaCerita = document.createElement("style");
gayaCerita.textContent = `
  .bagian #amplopCerita {
    position: relative;
    display: block;
    width: 100%;
    max-width: 280px;
    height: 170px;
    margin: 16px auto 4px;
    padding: 0;
    border-radius: 10px;
    overflow: hidden;
    background: #6f8d77;
    color: var(--kertas);
    box-shadow: 0 10px 24px rgba(61, 82, 67, 0.25);
  }
  .bagian #amplopCerita:hover { background: #64826c; }
  #amplopCerita::before {
    content: "";
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 100px;
    background: #587360;
    clip-path: polygon(0 0, 100% 0, 50% 100%);
  }
  #amplopCerita::after {
    content: "B";
    position: absolute;
    left: calc(50% - 28px);
    top: 70px;
    width: 56px;
    height: 56px;
    line-height: 56px;
    border-radius: 50%;
    background: var(--pink-tua);
    color: var(--kertas);
    font-size: 1.6rem;
    box-shadow: inset 0 0 0 5px #e692b0;
  }
  #amplopCerita span {
    position: absolute;
    left: 0; right: 0; bottom: 12px;
    font-size: 0.85rem;
    font-style: italic;
    color: var(--kertas);
  }
  .kertas {
    text-align: left;
    line-height: 1.7;
    margin-top: 14px;
    padding: 18px;
    border-radius: 10px;
    border: 2px dashed var(--sage-sedang);
    color: var(--sage-gelap);
    background: #f5f9f6;
    animation: muncul 0.9s ease-out;
  }
  .kertas p { margin: 0 0 14px; }
  .kertas p:last-child { margin-bottom: 0; }
`;
document.head.appendChild(gayaCerita);

tombolAkhir.onclick = function () {
  tombolAkhir.remove();
  buat("h2", pesanTerakhir, akhir);
  const amplopCerita = buat("button", "", akhir);
  amplopCerita.id = "amplopCerita";
  buat("span", "Cerita di balik web ini, pencet yaa", amplopCerita);
  amplopCerita.onclick = function () {
    amplopCerita.remove();
    const kertas = buat("div", "", akhir, "kertas");
    ceritaWeb.forEach(function (kalimat) { buat("p", kalimat, kertas); });
  };
};

// =========================================================================
// 5. MINI NOTES DALAM BOTOL KACA (Tema Pink + Sage, Fisika 2D & Pop-up)
// =========================================================================
const mnTeks = {
  judul: "Little notes, just for you",
  subjudul: "give it a little shake, or tap them one by one.",
  tombol: "Shake it!"
};

const gayaMiniNotes = document.createElement("style");
gayaMiniNotes.textContent = `
  .mn-bagian {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .mn-bagian .mn-judul {
    margin: 0 0 6px;
    font-family: Georgia, serif;
    font-size: 1.75rem;
    font-weight: bold;
    color: var(--sage-gelap);
    line-height: 1.2;
  }
  .mn-bagian .mn-subjudul {
    margin: 0 0 18px;
    font-family: "Courier New", Courier, monospace;
    font-size: 0.85rem;
    line-height: 1.45;
    color: var(--teks-lembut);
  }

  /* Wadah botol kaca */
  .mn-botol-wrap {
    position: relative;
    width: 210px;
    height: 312px;
    margin: 0 auto 18px;
    transform-origin: 50% 82%;
    filter: drop-shadow(0 14px 24px rgba(61, 82, 67, 0.2));
    user-select: none;
    -webkit-user-select: none;
  }
  .mn-botol-wrap.mengocok {
    animation: mnKocokBotol 0.88s cubic-bezier(.36, .07, .19, .97);
  }
  @keyframes mnKocokBotol {
    0%, 100% { transform: rotate(0deg) translate(0, 0); }
    14% { transform: rotate(-11deg) translate(-8px, -4px); }
    30% { transform: rotate(10deg) translate(8px, -6px); }
    46% { transform: rotate(-8deg) translate(-6px, -2px); }
    62% { transform: rotate(7deg) translate(5px, -4px); }
    78% { transform: rotate(-3deg) translate(-2px, 0); }
  }
  .mn-botol-svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }
  .mn-layer-belakang { z-index: 1; }
  .mn-layer-catatan {
    position: absolute;
    inset: 0;
    z-index: 2;
    pointer-events: none;
  }
  .mn-layer-depan { z-index: 3; }

  /* Kotak-kotak catatan kecil (squircle tiles) */
  .bagian .mn-tile {
    position: absolute;
    left: 0;
    top: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    min-height: 0;
    margin: 0;
    padding: 0;
    border-radius: 12px;
    border: 1.5px solid rgba(61, 82, 67, 0.14);
    box-shadow: 0 4px 10px rgba(61, 82, 67, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.45);
    cursor: pointer;
    pointer-events: auto;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
    will-change: transform;
    transition: box-shadow 0.2s ease, filter 0.2s ease;
  }
  .bagian .mn-tile svg {
    width: 56%;
    height: 56%;
    display: block;
    pointer-events: none;
  }
  .bagian .mn-tile:hover,
  .bagian .mn-tile:focus-visible {
    filter: brightness(1.05);
    box-shadow: 0 0 0 2.5px var(--kertas), 0 6px 14px rgba(61, 82, 67, 0.25);
    z-index: 5;
  }
  .bagian .mn-tile.terpilih {
    box-shadow: 0 0 0 3px var(--pink-tua), 0 0 14px rgba(214, 104, 142, 0.45), 0 6px 14px rgba(61, 82, 67, 0.22);
    z-index: 6;
  }

  /* Tombol Shake it! */
  .bagian #mn-shake-btn {
    width: auto;
    min-width: 146px;
    height: 44px;
    min-height: 44px;
    margin: 0;
    padding: 0 28px;
    border-radius: 999px;
    background: var(--pink-tua);
    color: var(--kertas);
    font-family: "Courier New", Courier, monospace;
    font-size: 0.94rem;
    font-weight: bold;
    box-shadow: 0 6px 16px rgba(185, 76, 115, 0.28);
    cursor: pointer;
    transition: background-color 0.22s ease, transform 0.16s ease, box-shadow 0.22s ease;
  }
  .bagian #mn-shake-btn:hover:not(:disabled) {
    background: var(--pink-gelap);
    transform: translateY(-1px);
  }
  .bagian #mn-shake-btn:disabled {
    background: #a5b7aa;
    color: var(--kertas);
    box-shadow: none;
    cursor: default;
    transform: scale(0.97);
  }

  /* Kartu ringkas catatan terpilih di bawah tombol */
  .bagian #mn-preview-btn {
    display: none;
    align-items: center;
    gap: 10px;
    width: 100%;
    max-width: 320px;
    height: auto;
    min-height: 52px;
    margin: 14px auto 0;
    padding: 11px 14px;
    border: 1.5px solid var(--sage-muda);
    border-radius: 14px;
    background: var(--kertas);
    color: var(--teks-utama);
    font-family: Georgia, serif;
    font-size: 0.88rem;
    line-height: 1.45;
    text-align: left;
    box-shadow: 0 6px 16px rgba(61, 82, 67, 0.12);
    cursor: pointer;
  }
  .bagian #mn-preview-btn:hover {
    background: #fff9fb;
  }
  .mn-preview-dot {
    width: 30px;
    height: 30px;
    border-radius: 9px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .mn-preview-dot svg { width: 17px; height: 17px; display: block; }
  .mn-preview-label { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
  .mn-preview-hint {
    font-family: "Courier New", Courier, monospace;
    font-size: 0.7rem;
    color: var(--sage-tua);
  }

  /* Modal pop-up saat catatan dibuka */
  #mn-modal {
    position: fixed;
    inset: 0;
    z-index: 60;
    display: none;
    align-items: center;
    justify-content: center;
    padding: 20px;
    background: rgba(45, 62, 50, 0.62);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
  }
  #mn-modal.terbuka { display: flex; }
  .mn-modal-kartu {
    width: 100%;
    max-width: 320px;
    padding: 24px 20px 18px;
    border-radius: 20px;
    background: var(--kertas);
    border: 1.5px solid var(--sage-muda);
    box-shadow: 0 18px 36px rgba(34, 48, 38, 0.28);
    text-align: center;
    color: var(--teks-utama);
    animation: muncul 0.28s ease-out;
  }
  .mn-modal-badge {
    width: 52px;
    height: 52px;
    margin: 0 auto 12px;
    border-radius: 15px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1.5px solid rgba(61, 82, 67, 0.14);
  }
  .mn-modal-badge svg { width: 28px; height: 28px; display: block; }
  .mn-modal-no {
    margin: 0 0 8px;
    font-family: "Courier New", Courier, monospace;
    font-size: 0.76rem;
    color: var(--pink-gelap);
  }
  .mn-modal-pesan {
    margin: 0 0 18px;
    font-family: Georgia, serif;
    font-size: 1.05rem;
    line-height: 1.65;
    color: var(--teks-utama);
  }
  #mn-modal .mn-tutup-btn {
    width: 100%;
    max-width: 170px;
    height: 42px;
    border-radius: 999px;
    background: var(--sage-tua);
    color: var(--kertas);
    font-family: "Courier New", Courier, monospace;
    font-size: 0.88rem;
    font-weight: bold;
    cursor: pointer;
  }
  #mn-modal .mn-tutup-btn:hover { background: var(--sage-gelap); }
`;
document.head.appendChild(gayaMiniNotes);

// Palet kotak-kotak catatan (pink, sage & cream selang-seling)
const mnPaletTile = [
  { bg: "#fffdf9", fg: "#d6688e" },
  { bg: "#6f8e78", fg: "#fffdf9" },
  { bg: "#f6cfdc", fg: "#3d5243" },
  { bg: "#4c6654", fg: "#fadce6" },
  { bg: "#d9e6dc", fg: "#b94c73" },
  { bg: "#d87c9d", fg: "#fffdf9" }
];

// Ikon lucu vektor di setiap kotak catatan
const mnIkonList = [
  function (c) { return '<svg viewBox="0 0 24 24"><path fill="' + c + '" d="M12 20.5S4.5 15.6 4.5 9.8C4.5 7 6.7 5 9.2 5c1.5 0 2.8.8 2.8 2 0-1.2 1.3-2 2.8-2 2.5 0 4.7 2 4.7 4.8 0 5.8-7.5 10.7-7.5 10.7z"/></svg>'; },
  function (c) { return '<svg viewBox="0 0 24 24"><path fill="' + c + '" d="M12 3.2l2.6 5.4 5.9.8-4.3 4.2 1 5.9L12 16.7l-5.2 2.8 1-5.9-4.3-4.2 5.9-.8z"/></svg>'; },
  function (c) { return '<svg viewBox="0 0 24 24"><path fill="' + c + '" d="M15 4v9.6a3 3 0 1 1-1.6-2.7V6.6l-5 1.1v7.6a3 3 0 1 1-1.6-2.7V6.2L15 4z"/></svg>'; },
  function (c) { return '<svg viewBox="0 0 24 24" fill="none" stroke="' + c + '" stroke-width="2" stroke-linecap="round"><path d="M4 17a8 8 0 0 1 16 0"/><path d="M7.5 17a4.5 4.5 0 0 1 9 0"/><circle cx="12" cy="17" r="1.2" fill="' + c + '" stroke="none"/></svg>'; },
  function (c) { return '<svg viewBox="0 0 24 24" fill="none" stroke="' + c + '" stroke-width="1.9" stroke-linejoin="round"><rect x="4" y="9" width="16" height="11" rx="2"/><path d="M3 9h18M12 9v11M12 9c-1.8 0-3.5-1.2-3.5-2.6S10 4 12 6.8C14 4 15.5 5 15.5 6.4S13.8 9 12 9z"/></svg>'; },
  function (c) { return '<svg viewBox="0 0 24 24"><circle cx="12" cy="7.5" r="3" fill="' + c + '"/><circle cx="16.3" cy="10.6" r="3" fill="' + c + '"/><circle cx="14.6" cy="15.6" r="3" fill="' + c + '"/><circle cx="9.4" cy="15.6" r="3" fill="' + c + '"/><circle cx="7.7" cy="10.6" r="3" fill="' + c + '"/><circle cx="12" cy="12" r="2.2" fill="#f7e2a6"/></svg>'; },
  function (c) { return '<svg viewBox="0 0 24 24" fill="none" stroke="' + c + '" stroke-width="1.9" stroke-linejoin="round"><rect x="3.5" y="6" width="17" height="12" rx="2.5"/><path d="M4.5 7.5l7.5 6 7.5-6"/></svg>'; },
  function (c) { return '<svg viewBox="0 0 24 24"><path fill="' + c + '" d="M12 2.5c.8 5.2 2.3 6.7 7.5 7.5-5.2.8-6.7 2.3-7.5 7.5-.8-5.2-2.3-6.7-7.5-7.5 5.2-.8 6.7-2.3 7.5-7.5z"/></svg>'; }
];

// Bangun halaman Mini Notes
halamanToples = document.createElement("div");
halamanToples.className = "halaman";
const mnWadah = buat("div", "", halamanToples, "bagian mn-bagian");
buat("h3", mnTeks.judul, mnWadah, "mn-judul");
buat("p", mnTeks.subjudul, mnWadah, "mn-subjudul");

const mnBotolWrap = buat("div", "", mnWadah, "mn-botol-wrap");
mnBotolWrap.innerHTML =
  '<svg class="mn-botol-svg mn-layer-belakang" viewBox="0 0 210 312" aria-hidden="true">' +
    '<rect x="76" y="4" width="58" height="20" rx="5" fill="#5f7b67" stroke="#455b4b" stroke-width="1.4"/>' +
    '<rect x="81" y="7" width="12" height="12" rx="3" fill="#7c9b85" opacity="0.55"/>' +
    '<rect x="72" y="21" width="66" height="8" rx="4" fill="#4f6956" stroke="#3e5344" stroke-width="1.2"/>' +
    '<path d="M82 29 L128 29 L128 60 C128 78 186 88 186 126 L186 266 C186 286 172 298 152 298 L58 298 C38 298 24 286 24 266 L24 126 C24 88 82 78 82 60 Z" fill="rgba(255, 253, 249, 0.6)" stroke="rgba(95, 123, 103, 0.45)" stroke-width="2.2"/>' +
    '<path d="M34 274 C36 286 46 291 60 291 L150 291 C164 291 174 286 176 274 C166 281 154 283 142 283 L68 283 C56 283 44 281 34 274 Z" fill="rgba(217, 230, 220, 0.65)"/>' +
  '</svg>' +
  '<div class="mn-layer-catatan"></div>' +
  '<svg class="mn-botol-svg mn-layer-depan" viewBox="0 0 210 312" aria-hidden="true">' +
    '<path d="M40 132 L40 256 C40 264 43 271 48 276" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M52 108 C46 115 43 122 42 128" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="3.5" stroke-linecap="round"/>' +
    '<path d="M170 136 L170 248" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="2.6" stroke-linecap="round"/>' +
    '<line x1="91" y1="36" x2="91" y2="56" stroke="rgba(255,255,255,0.7)" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M82 29 L128 29 L128 60 C128 78 186 88 186 126 L186 266 C186 286 172 298 152 298 L58 298 C38 298 24 286 24 266 L24 126 C24 88 82 78 82 60 Z" fill="none" stroke="rgba(255, 255, 255, 0.55)" stroke-width="1.2"/>' +
  '</svg>';

const mnLayerCatatan = mnBotolWrap.querySelector(".mn-layer-catatan");

const mnShakeBtn = buat("button", mnTeks.tombol, mnWadah);
mnShakeBtn.id = "mn-shake-btn";
mnShakeBtn.type = "button";

const mnPreviewBtn = buat("button", "", mnWadah);
mnPreviewBtn.id = "mn-preview-btn";
mnPreviewBtn.type = "button";

// Modal pop-up untuk membaca isi catatan lengkap
const mnModal = buat("div", "", document.body);
mnModal.id = "mn-modal";
const mnModalKartu = buat("div", "", mnModal, "mn-modal-kartu");
const mnModalBadge = buat("div", "", mnModalKartu, "mn-modal-badge");
const mnModalNo = buat("p", "", mnModalKartu, "mn-modal-no");
const mnModalPesan = buat("p", "", mnModalKartu, "mn-modal-pesan");
const mnTutupBtn = buat("button", "Tutup", mnModalKartu, "mn-tutup-btn");
mnTutupBtn.type = "button";

function tutupModalMiniNotes() {
  mnModal.classList.remove("terbuka");
}
mnTutupBtn.onclick = tutupModalMiniNotes;
mnModal.onclick = function (e) {
  if (e.target === mnModal) tutupModalMiniNotes();
};
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && mnModal.classList.contains("terbuka")) tutupModalMiniNotes();
});

// Ukuran tile menyesuaikan otomatis jika jumlah catatan bertambah
const mnUkuranTile = catatanKecil.length > 10 ? 34 : catatanKecil.length > 7 ? 38 : 44;
const mnRadius = mnUkuranTile / 2;

const mnBodies = catatanKecil.map(function (pesan, idx) {
  const palet = mnPaletTile[idx % mnPaletTile.length];
  const ikonSvg = mnIkonList[idx % mnIkonList.length](palet.fg);
  const el = document.createElement("button");
  el.type = "button";
  el.className = "mn-tile";
  el.setAttribute("aria-label", "Buka catatan ke-" + (idx + 1));
  el.style.width = mnUkuranTile + "px";
  el.style.height = mnUkuranTile + "px";
  el.style.backgroundColor = palet.bg;
  el.innerHTML = ikonSvg;
  mnLayerCatatan.appendChild(el);

  // Posisi awal rapi bertumpuk di dasar botol
  const kolom = idx % 3;
  const baris = Math.floor(idx / 3);
  const body = {
    idx: idx,
    pesan: pesan,
    palet: palet,
    ikonSvg: ikonSvg,
    el: el,
    r: mnRadius,
    x: 62 + kolom * 43 + (Math.random() - 0.5) * 6,
    y: 256 - baris * 46 - Math.random() * 6,
    vx: 0,
    vy: 0,
    sudut: (Math.random() - 0.5) * 34,
    vSudut: 0
  };

  el.onclick = function () {
    sorotTile(idx, false);
    bukaModalMiniNotes(idx);
  };
  return body;
});

let mnTerpilih = -1;
let mnAntreanAcak = [];

function sorotTile(idx, tampilkanPreview) {
  mnTerpilih = idx;
  mnBodies.forEach(function (b) {
    b.el.classList.toggle("terpilih", b.idx === idx);
  });
  if (tampilkanPreview && mnBodies[idx]) {
    const b = mnBodies[idx];
    mnPreviewBtn.innerHTML =
      '<span class="mn-preview-dot" style="background:' + b.palet.bg + ';border:1px solid rgba(61,82,67,0.16);">' + b.ikonSvg + '</span>' +
      '<span class="mn-preview-label">' +
        '<span></span>' +
        '<span class="mn-preview-hint">ketuk untuk buka catatan</span>' +
      '</span>';
    mnPreviewBtn.querySelector(".mn-preview-label span").textContent = b.pesan;
    mnPreviewBtn.style.display = "flex";
    mnPreviewBtn.onclick = function () { bukaModalMiniNotes(idx); };
  }
}

function bukaModalMiniNotes(idx) {
  const b = mnBodies[idx];
  if (!b) return;
  mnModalBadge.style.backgroundColor = b.palet.bg;
  mnModalBadge.innerHTML = b.ikonSvg;
  mnModalNo.textContent = "Catatan " + (idx + 1) + " dari " + mnBodies.length;
  mnModalPesan.textContent = b.pesan;
  mnModal.classList.add("terbuka");
}

function ambilIndeksAcakBerikutnya() {
  if (mnAntreanAcak.length === 0) {
    mnAntreanAcak = mnBodies.map(function (b) { return b.idx; });
    for (let i = mnAntreanAcak.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = mnAntreanAcak[i];
      mnAntreanAcak[i] = mnAntreanAcak[j];
      mnAntreanAcak[j] = tmp;
    }
    if (mnAntreanAcak.length > 1 && mnAntreanAcak[mnAntreanAcak.length - 1] === mnTerpilih) {
      const pertama = mnAntreanAcak.shift();
      mnAntreanAcak.push(pertama);
    }
  }
  return mnAntreanAcak.pop();
}

function batasDindingBotol(y, r) {
  let kiri = 30;
  let kanan = 180;
  if (y < 126) {
    const t = Math.max(0, Math.min(1, (y - 62) / (126 - 62)));
    const ease = t * t * (3 - 2 * t);
    kiri = 88 - ease * (88 - 30);
    kanan = 122 + ease * (180 - 122);
  } else if (y > 266) {
    const t = Math.max(0, Math.min(1, (y - 266) / (286 - 266)));
    const masuk = t * t * 18;
    kiri += masuk;
    kanan -= masuk;
  }
  return { minX: kiri + r, maxX: kanan - r };
}

function gambarPosisiTile() {
  mnBodies.forEach(function (b) {
    b.el.style.transform =
      "translate3d(" + (b.x - b.r).toFixed(2) + "px, " + (b.y - b.r).toFixed(2) + "px, 0) rotate(" + b.sudut.toFixed(1) + "deg)";
  });
}

function langkahFisika(dt) {
  const gravitasi = 960;
  const pantulan = 0.36;
  const maxYBase = 284;

  // Gerak gravitasi & redaman udara
  mnBodies.forEach(function (b) {
    b.vy += gravitasi * dt;
    b.vx *= 0.992;
    b.vSudut *= 0.94;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.sudut += b.vSudut * dt;
  });

  // Tabrakan antar tile & dinding botol (3 iterasi supaya tumpukan stabil)
  for (let iter = 0; iter < 3; iter++) {
    for (let i = 0; i < mnBodies.length; i++) {
      for (let j = i + 1; j < mnBodies.length; j++) {
        const a = mnBodies[i];
        const b = mnBodies[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const jarakSq = dx * dx + dy * dy;
        const minJarak = a.r + b.r - 3;
        if (jarakSq < minJarak * minJarak) {
          const jarak = Math.sqrt(jarakSq) || 0.01;
          const nx = dx / jarak;
          const ny = dy / jarak;
          const tumpuk = (minJarak - jarak) * 0.52;
          a.x -= nx * tumpuk;
          a.y -= ny * tumpuk;
          b.x += nx * tumpuk;
          b.y += ny * tumpuk;

          if (iter === 0) {
            const rvx = b.vx - a.vx;
            const rvy = b.vy - a.vy;
            const velN = rvx * nx + rvy * ny;
            if (velN < 0) {
              const imp = -(1 + pantulan) * velN * 0.5;
              a.vx -= imp * nx;
              a.vy -= imp * ny;
              b.vx += imp * nx;
              b.vy += imp * ny;
              const putar = (rvx * ny - rvy * nx) * 0.16;
              a.vSudut -= putar;
              b.vSudut += putar;
            }
          }
        }
      }
    }

    mnBodies.forEach(function (b) {
      const minY = 92 + b.r;
      const maxY = maxYBase - b.r;
      if (b.y > maxY) {
        b.y = maxY;
        if (b.vy > 0) b.vy = Math.abs(b.vy) < 28 ? 0 : -b.vy * pantulan;
        b.vx *= 0.85;
        b.vSudut *= 0.8;
      } else if (b.y < minY) {
        b.y = minY;
        if (b.vy < 0) b.vy *= -pantulan;
      }

      const batas = batasDindingBotol(b.y, b.r);
      if (batas.minX > batas.maxX) {
        b.x = 105;
        b.vx *= -0.2;
      } else if (b.x < batas.minX) {
        b.x = batas.minX;
        if (b.vx < 0) b.vx *= -pantulan;
      } else if (b.x > batas.maxX) {
        b.x = batas.maxX;
        if (b.vx > 0) b.vx *= -pantulan;
      }
    });
  }

  // Redam getaran mikro saat sudah diam
  mnBodies.forEach(function (b) {
    if (Math.abs(b.vx) < 4 && Math.abs(b.vy) < 10 && b.y >= maxYBase - b.r - 1.5) {
      b.vx = 0;
      b.vy = 0;
      if (Math.abs(b.vSudut) < 6) b.vSudut = 0;
    }
  });
}

let mnRafId = null;
let mnLastTime = 0;
let mnSedangKocok = false;

function loopFisika(sekarang) {
  if (!mnLastTime) mnLastTime = sekarang;
  const dt = Math.min(0.032, (sekarang - mnLastTime) / 1000);
  mnLastTime = sekarang;
  langkahFisika(dt);
  gambarPosisiTile();
  mnRafId = requestAnimationFrame(loopFisika);
}

nyalakanFisikaMiniNotes = function () {
  gambarPosisiTile();
  if (!mnRafId) {
    mnLastTime = 0;
    mnRafId = requestAnimationFrame(loopFisika);
  }
};

matikanFisikaMiniNotes = function () {
  if (mnRafId) {
    cancelAnimationFrame(mnRafId);
    mnRafId = null;
    mnLastTime = 0;
  }
};

function lemparCatatan() {
  mnBodies.forEach(function (b) {
    b.vx += (Math.random() - 0.5) * 420;
    b.vy = -(310 + Math.random() * 270);
    b.vSudut = (Math.random() - 0.5) * 460;
  });
}

mnShakeBtn.onclick = function () {
  if (mnSedangKocok || mnBodies.length === 0) return;
  mnSedangKocok = true;
  mnShakeBtn.disabled = true;
  nyalakanFisikaMiniNotes();

  mnBotolWrap.classList.remove("mengocok");
  void mnBotolWrap.offsetWidth;
  mnBotolWrap.classList.add("mengocok");

  lemparCatatan();
  setTimeout(lemparCatatan, 260);

  setTimeout(function () {
    mnBotolWrap.classList.remove("mengocok");
    const pilih = ambilIndeksAcakBerikutnya();
    sorotTile(pilih, true);
    mnSedangKocok = false;
    mnShakeBtn.disabled = false;
  }, 940);
};

gambarPosisiTile();

// Sisipkan halaman Mini Notes tepat sebelum halaman terakhir
const posisi = halaman.length - 1;
buat("button", "Lanjut ✨", halamanToples).onclick = function () {
  bukaHalaman(posisi + 1);
  taburBunga();
};
kejutan.insertBefore(halamanToples, halaman[posisi]);
halaman.splice(posisi, 0, halamanToples);

// Tampilkan halaman awal
bukaHalaman(0);

// =========================================================================
// 6. PEMUTAR MUSIK LATAR MP3 (Pil Sage + Pink di pojok kiri bawah)
// =========================================================================
if (lagu) {
  lagu.src = "about:blank";
  lagu.style.display = "none";
}

const gayaMusik = document.createElement("style");
gayaMusik.textContent = `
  #pemutar-musik {
    position: fixed;
    left: 16px;
    bottom: 16px;
    z-index: 40;
    display: flex;
    align-items: center;
    gap: 10px;
    max-width: calc(100vw - 32px);
    padding: 7px 8px 7px 10px;
    border-radius: 999px;
    background: #48604f;
    border: 1.5px solid #698571;
    box-shadow: 0 10px 24px rgba(45, 62, 50, 0.28);
    color: #fffdf9;
    font-family: Georgia, serif;
    box-sizing: border-box;
  }
  #pm-piringan {
    position: relative;
    width: 34px;
    height: 34px;
    flex-shrink: 0;
    border-radius: 50%;
    background: repeating-radial-gradient(circle, #2a392e 0 2px, #3b4f41 2px 4px);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  #pm-piringan::after {
    content: "";
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #f4bfd0;
    border: 2px solid #fffdf9;
  }
  #pemutar-musik.memutar #pm-piringan {
    animation: pmPutar 4.2s linear infinite;
  }
  @keyframes pmPutar { to { transform: rotate(360deg); } }

  #pm-info {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    min-width: 0;
    line-height: 1.15;
    text-align: left;
  }
  #pm-judul {
    font-size: 0.84rem;
    font-weight: bold;
    color: #fffdf9;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 140px;
  }
  #pm-artis {
    font-family: "Courier New", Courier, monospace;
    font-size: 0.7rem;
    color: #d6e4da;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 140px;
  }

  #pm-eq {
    display: flex;
    align-items: flex-end;
    gap: 2.5px;
    height: 16px;
    padding: 0 2px;
    flex-shrink: 0;
  }
  #pm-eq span {
    width: 3px;
    height: 4px;
    border-radius: 99px;
    background: #f4bfd0;
  }
  #pemutar-musik.memutar #pm-eq span:nth-child(1) { animation: pmEq 0.75s ease-in-out infinite; }
  #pemutar-musik.memutar #pm-eq span:nth-child(2) { animation: pmEq 0.55s ease-in-out infinite 0.15s; }
  #pemutar-musik.memutar #pm-eq span:nth-child(3) { animation: pmEq 0.85s ease-in-out infinite 0.3s; }
  #pemutar-musik.memutar #pm-eq span:nth-child(4) { animation: pmEq 0.65s ease-in-out infinite 0.1s; }
  @keyframes pmEq {
    0%, 100% { height: 4px; }
    50% { height: 15px; }
  }

  #pemutar-musik #pm-tombol {
    width: 38px;
    height: 38px;
    min-height: 0;
    padding: 0;
    margin: 0;
    border-radius: 50%;
    border: none;
    background: #f4bfd0;
    color: #3d5243;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    cursor: pointer;
    box-shadow: 0 4px 10px rgba(34, 48, 38, 0.22);
  }
  #pemutar-musik #pm-tombol:hover { background: #eeabc1; }
  #pemutar-musik #pm-tombol svg { width: 16px; height: 16px; fill: currentColor; }
`;
document.head.appendChild(gayaMusik);

const pmBox = document.createElement("div");
pmBox.id = "pemutar-musik";
pmBox.innerHTML =
  '<div id="pm-piringan"></div>' +
  '<div id="pm-info">' +
    '<span id="pm-judul"></span>' +
    '<span id="pm-artis"></span>' +
  '</div>' +
  '<div id="pm-eq" aria-hidden="true"><span></span><span></span><span></span><span></span></div>' +
  '<button id="pm-tombol" type="button" aria-label="Putar atau jeda lagu"></button>';
document.body.appendChild(pmBox);

const pmJudul = document.getElementById("pm-judul");
const pmArtis = document.getElementById("pm-artis");
const pmTombol = document.getElementById("pm-tombol");
pmJudul.textContent = judulLagu;
pmArtis.textContent = artisLagu;

const ikonPlay = '<svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg>';
const ikonPause = '<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zm6 0h4v14h-4z"/></svg>';

const audioMusik = new Audio();
audioMusik.loop = true;
audioMusik.preload = "auto";
let indeksFile = 0;
let laguHabis = false;
audioMusik.src = daftarFileLagu[indeksFile];

function perbaruiTampilanMusik() {
  const jalan = !audioMusik.paused && !audioMusik.ended;
  pmBox.classList.toggle("memutar", jalan);
  pmTombol.innerHTML = jalan ? ikonPause : ikonPlay;
}

audioMusik.addEventListener("playing", function () {
  laguHabis = false;
  pmArtis.textContent = artisLagu;
  perbaruiTampilanMusik();
});
audioMusik.addEventListener("pause", perbaruiTampilanMusik);
audioMusik.addEventListener("canplay", function () {
  laguHabis = false;
  pmArtis.textContent = artisLagu;
});
audioMusik.addEventListener("error", function () {
  if (indeksFile < daftarFileLagu.length - 1) {
    indeksFile++;
    audioMusik.src = daftarFileLagu[indeksFile];
    audioMusik.load();
  } else {
    laguHabis = true;
    pmArtis.textContent = "file mp3 tidak ada";
    perbaruiTampilanMusik();
  }
});

function mulaiMusikLokal() {
  if (laguHabis) {
    indeksFile = 0;
    laguHabis = false;
    audioMusik.src = daftarFileLagu[0];
    audioMusik.load();
  }
  const janji = audioMusik.play();
  if (janji && typeof janji.catch === "function") {
    janji.catch(function () {
      pmArtis.textContent = "ketuk untuk putar";
      perbaruiTampilanMusik();
    });
  }
}

pmTombol.onclick = function () {
  if (audioMusik.paused) {
    mulaiMusikLokal();
  } else {
    audioMusik.pause();
  }
};

perbaruiTampilanMusik();

// Sambungkan tombol Buka Kejutan (cekKunci) agar musik langsung menyala saat password benar
const cekKunciAsli = window.cekKunci;
window.cekKunci = function () {
  if (typeof cekKunciAsli === "function") cekKunciAsli();
  const layarKejutan = document.getElementById("kejutan");
  if (layarKejutan && layarKejutan.style.display === "flex") {
    mulaiMusikLokal();
  }
};