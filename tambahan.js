// ====== BAGIAN YANG BOLEH KAMU UBAH ======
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

// ====== MESIN WEBSITE (tidak perlu diubah) ======
const gaya = document.createElement("style");
gaya.textContent = `
  .bagian { width: 100%; max-width: 380px; margin-top: 56px; }
  .galeri { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .bagian .polaroid { width: 100%; height: auto; padding: 8px; border-radius: 4px; background: white; color: #7a3b52; box-shadow: 0 8px 18px rgba(122,59,82,0.2); }
  .polaroid:nth-child(odd) { transform: rotate(-2deg); }
  .polaroid:nth-child(even) { transform: rotate(2deg); }
  .polaroid img, .polaroid .kosong { display: flex; align-items: center; justify-content: center; width: 100%; aspect-ratio: 1; object-fit: cover; background: #ffd9e4; font-size: 2rem; }
  .polaroid span { display: block; margin-top: 8px; font-size: 0.85rem; }
  #besar { position: fixed; inset: 0; z-index: 3; display: none; align-items: center; justify-content: center; background: rgba(60,20,35,0.9); }
  #besar img { max-width: 92%; max-height: 85%; border: 8px solid white; }
  .garis { text-align: left; border-left: 3px solid #f27aa2; padding-left: 18px; }
  .garis small { color: #b0486d; }
  .garis h4 { margin: 4px 0; }
  .garis p { margin: 0 0 22px; }
  .bagian button { width: 100%; height: auto; min-height: 48px; margin-top: 10px; padding: 10px; }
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
  buat("h3", judul, bagian);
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
tombolAkhir.onclick = function () {
  tombolAkhir.remove();
  buat("h2", pesanTerakhir, akhir);
  hujanBunga();
};

// ====== HALAMAN DAN ANIMASI ======
const gayaHalaman = document.createElement("style");
gayaHalaman.textContent = `
  .halaman { display: none; flex-direction: column; align-items: center; width: 100%; max-width: 420px; flex-shrink: 0; animation: masuk 0.8s ease-out; }
  .halaman.aktif { display: flex; }
  .halaman .bagian { margin-top: 0; }
  .halaman > button { height: auto; min-height: 50px; flex-shrink: 0; margin: 24px 0; }
  @keyframes masuk { from { opacity: 0; transform: translateX(80px) scale(0.9); } }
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

function bukaHalaman(nomorHalaman) {
  halaman.forEach(function (kotak, i) {
    kotak.classList.toggle("aktif", i === nomorHalaman);
  });
  kejutan.scrollTop = 0;
}

// 4. Bunga kecil setiap ganti halaman
function taburBunga() {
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

bukaHalaman(0);

// ====== HUJAN BUNGA DI HALAMAN TERAKHIR (di belakang tulisan) ======
const gayaHujan = document.createElement("style");
gayaHujan.textContent = `
  #hujanBelakang { position: fixed; inset: 0; z-index: 0; display: none; overflow: hidden; pointer-events: none; }
  #hujanBelakang span { position: absolute; top: -60px; }
  .halaman, #lagu { position: relative; z-index: 1; }
  .kartu-akhir { background: rgba(255,253,248,0.92); border-radius: 16px; padding: 16px; box-sizing: border-box; }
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

// Nyalakan hujan hanya di halaman terakhir
const bukaAsli = bukaHalaman;
bukaHalaman = function (n) {
  bukaAsli(n);
  hujanBelakang.style.display = n === halaman.length - 1 ? "block" : "none";
};

// Matikan bunga yang lewat di depan tulisan pada halaman terakhir
const taburAsli = taburBunga;
taburBunga = function () {
  if (!halaman[halaman.length - 1].classList.contains("aktif")) taburAsli();
};
tombolAkhir.onclick = function () {
  tombolAkhir.remove();
  buat("h2", pesanTerakhir, akhir);
};

// ====== CERITA DI BALIK WEBSITE (boleh kamu ubah) ======
const ceritaWeb = [
  "Awalnya aku cuma pengen kasih kejutan yang beda buat ulang tahunmu.",
  "Masalahnya, aku belum pernah ngoding website sama sekali. Jadi aku belajar pelan-pelan, sambil tanya-tanya ke AI.",
  "Sempat bingung bikin folder, halamannya putih terus, tombolnya juga pernah hilang. Tapi aku lanjut, soalnya ini buat kamu.",
  "Kata sandinya tanggal jadian kita. Hujan bunganya terinspirasi dari buket warna-warni, dan lagunya Alexandra dari Reality Club.",
  "Mungkin belum sempurna, tapi semuanya kubuat sambil mikirin kamu. 🤍"
];

const gayaCerita = document.createElement("style");
gayaCerita.textContent = `
  .bagian #amplopCerita { position: relative; display: block; width: 100%; max-width: 280px; height: 170px; margin: 16px auto; padding: 0; border-radius: 8px; overflow: hidden; background: #c99a6b; color: #4a2b18; box-shadow: 0 10px 24px rgba(74,43,24,0.35); }
  #amplopCerita::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 100px; background: #b98555; clip-path: polygon(0 0, 100% 0, 50% 100%); }
  #amplopCerita::after { content: "B"; position: absolute; left: calc(50% - 28px); top: 70px; width: 56px; height: 56px; line-height: 56px; border-radius: 50%; background: #9e2b45; color: #ffe3c2; font-size: 1.6rem; box-shadow: inset 0 0 0 5px #b73a56; }
  #amplopCerita span { position: absolute; left: 0; right: 0; bottom: 12px; font-size: 0.85rem; font-style: italic; }
  .kertas { text-align: left; line-height: 1.7; padding: 18px; border-radius: 8px; border: 2px dashed #8b5a2b; color: #3b2212; background: #cfa679; animation: muncul 0.9s ease-out; }
  .kertas p { margin: 0 0 16px; }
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