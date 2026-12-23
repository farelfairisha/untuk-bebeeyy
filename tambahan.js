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
const tombolAkhir = buat("button", "Satu lagi buat kamu 🎁", akhir);
tombolAkhir.onclick = function () {
  tombolAkhir.remove();
  buat("h2", pesanTerakhir, akhir);
  hujanBunga();
};
