// =========================================================================
// 1. BAGIAN WARNA TEMA (Soft Pink + Sage Green — gampang diubah di sini)
// =========================================================================
const warnaTema = {
  // Latar lembut (perpaduan cream, soft pink & mist sage)
  latarPembuka: "linear-gradient(180deg, #f4e7e1 0%, #f4e7e1 56%, #f4e7e1 100%)",
  latarKejutan: "linear-gradient(180deg, #f4e7e1 0%, #f4e7e1 52%, #f4e7e1 100%)",

  // Pink (aksen romantis)
  pinkMuda: "#ffb6c1",
  pinkSedang: "#f0a9c0",
  pinkTua: "#d6688e",
  pinkGelap: "#9a4a62",

  // Sage Green (penyeimbang biar tidak pink semua)
  sageMuda: "#f4e7e1",
  sageSedang: "#a0b391",
  sageTua: "#43523a",
  sageGelap: "#43523a",

  // Netral & teks
  kertas: "#fffdf9",
  teksUtama: "#43523a",
  teksLembut: "#43523a"
};

// =========================================================================
// 2. DATA KONTEN (Boleh kamu ubah sesukamu)
// =========================================================================
// Ganti "nama" sesukamu. "folder" harus sama persis dengan nama folder di GitHub.
const album = [
     {
     nama: "Pra Official",
     folder: "pra-official",
     jumlah: 10,
     ikon: "👦 👧",
     ekstensi: "jpeg"
   },
  { nama: "Official Date", 
    folder: "official-date", 
    jumlah: 10, 
    ikon: "💞", 
    ekstensi: "jpeg"
  },
  { nama: "Eat", 
    folder: "eat", 
    jumlah: 10, 
    ikon: "🍜",  
    ekstensi: "jpeg"
  },
  { nama: "Photobooth", 
    folder: "photobooth", 
    jumlah: 10, 
    ikon: "📸", 
    ekstensi: "jpeg"},
  { nama: "Random", 
    folder: "random", 
    jumlah: 10, 
    ikon: "🎀", 
    ekstensi: "jpeg"},
  { nama: "Celebration", 
    folder: "celebration", 
    jumlah: 10, 
    ikon: "🎉", 
    ekstensi: "jpeg" }
];

const momen = [
  { tanggal: "13 April 2025", judul: "Kita jadian", isi: "Hari pertama cerita kita dimulai." },
  { tanggal: "Ganti tanggal", judul: "Kencan pertama", isi: "Tulis ceritanya di sini." },
  { tanggal: "Ganti tanggal", judul: "Momen paling lucu", isi: "Tulis ceritanya di sini." },
  { tanggal: "25 Desember 2026", judul: "Ulang tahunmu", isi: "Dan aku masih di sini buat kamu." }
];

// "benar" = urutan jawaban yang benar, dihitung dari 0
const soal = [
  { tanya: "Kapan pertama kali kita ketemu?", pilihan: ["Indomaret Keboan", "Parkiran UNAIR", "Jalanan Ketintang"], benar: 0 },
  { tanya: "Siapa yang paling sering kangen?", pilihan: ["Kamu", "Aku", "Dua-duanya"], benar: 2 },
  { tanya: "Apa nama panggilan yang paling kamu suka?", pilihan: ["Bebeeyy", "Sayang", "Adekk"], benar: 2 },
  { tanya: "Kalau lagi capek atau harinya berat, paling enak ngapain?", pilihan: ["Boboo seharian", "Peluk, cerita & scroll bareng aku", "Main HP scroll tiktok"], benar: 1 },
  { tanya: "Kalau kita lagi cari makanan, biasanya siapa yang paling lama milih menu?", pilihan: ["Aku", "Bebeeyy", "Sama-sama bingung"], benar: 2 },
  { tanya: "Kalau kita lagi main, hal apa yang jadi moment yang ditunggu-tunggu?", pilihan: ["Nongkrong + bahas hot news", "Photobooth", "Mukbang"], benar: 1 },
  { tanya: "Kalau nanti kita punya waktu luang seharian, paling enak ngapain?", pilihan: ["Pelukan sampe mampus", "Tiduran masing-masing", "Scroll HP seharian bareng-bareng"], benar: 0 }
];

const pesanTerakhir = "Makasih sudah baca sampai dislide ini. Hadiah terbaikku itu kamu, dan hadiah terbaik kamu itu aku. AHAHAHAHAA. Selamat ulang tahun, sayangg cintakuu 🤍";

const ceritaWeb = [
  "Jadi awal mula web ini terbentuk itu karena janjiku sendiri dari satu tahun yang lalu, yg dimana aku bilang ke diriku sendiri kalo misal aku udah lumayan punya bekal untuk bikin website, aku juga akan bikinin website buat bebeeyy sendiri. Terus, keinginan mewujudkan janji tsb makin kuat lagi waktu bebeeyy cerita, kalo farah dibikin web sama cowoknya.",
  "Jujur, aku iri dan egoku kena banget saat itu sampee jadi ambisi. Tpi masalah utamanya, aku belum pernah ngoding website sama sekali. Jadi aku belajar sendiri pelan-pelan secara otodidak dari akhir bulan November itu diam-diam biar bebeeyy gatau kalo aku mau bikin ini, hehehehe. Fyi ini kali pertama aku bikin website sendiri, yaa meskipun sambil tanya-tanya ke AI, tpi aku faham seluruh alur dibaliknya mulai dari tampilan, tata letak dan warnanya.",
  "Cerita dikit yaa, awalnya tuh di 2 minggu pertama sempat bingung gimana cara bikin folder biar connect satu sama lain. Banyak bgt kendala waktu awal aku nyobanya, mulai dari halamannya yang putih terus dan gaada tulisannya lah, tombolnya gabisa dipencet lah, bahkan sampee pernah hilang juga. Meski susah, pusing tpi aku tetep lanjut coba, soalnya aku pengen penuhin janjiku dan buat kasih kamu hadiah yang beda dari temen-temen kamu lainnya.(hrsny sh kl mrka tw km dpt web gni psti udh keluar tuh kalimat 'when yah...' nya)",
  "Untuk filosofi Kata sandinya aku buat tanggal jadian kita biar kita inget terus dan gaboleh lupa sama tgl ini. Background polkadot itu kesukaan kamu, Hujan bunganya terinspirasi dari buket thumbelina, yang mungkin ditahun ini aku belum bisa ngasih secara fisiknya didepan kamu, but aku pengen banget kasih bunga itu buat bebeeyy secepat mungkin. lalu backsound ini juga sebenernya pengen pake lagu hannah montana, tpi aku mikir jangka panjangnya soalnya kalo aku masukin lagu itu kesini pasti nanti akan kena pelanggaran hak cipta, jadi aku searching 2-3 hari an buat backsound doang. hehehehe",
  "Mungkin hasil website ini belum sesuai dengan apa yang kamu harapkan, mulai dari animasinya, tata letaknya, pilihan warna websitenya, dan masih banyak lagi kurangnya dari website ini. tapi dari langkah awalku ini semoga kamu bisa merasa sedikit puas dan suka dengan hasil yang aku usahakan yang terbaik ini. I LOVE YOU, MWAAHHH🤍🤍🤍"

];

// Format: ["Judul", "Isi catatan"] (boleh diubah atau ditambah)
const catatanKecil = [
  ["Laughter", "Aku suka liat kamu ketawa bahagia."],
  ["Rest", "Kalau capek, istirahat aja dulu yaa sayang. Jangan nyerah dulu, aku temenin."],
  ["Patience", "Makaciw yaww sudah sabar sama aku."],
  ["Pretty", "Kamu cantik, meskipun pas lagi ngambek dan gapake make up sekalipun."],
  ["Proud", "Aku bangga sama kamu bisa bertahan sampai titik ini."],
  ["Wish", "Semoga tahun ini banyak hal baik mengiringi langkah kamu."],
  ["Home", "Dekat kamu, rasanya kayak 'pulang' ke 'rumah' sendiri."],
  ["Smile", "Senyum bebeeyy bisa bikin mood hariku 100000%."],
  ["Stay", "Tetap bareng sama aku, yaa sayangg."],
  ["Dream", "Kejar mimpimu, aku dukung disini, 'disamping'"],
  ["Health", "Jaga kesehatan, dan jaga diri baik-baik dimanapun kamu berada, jangan sampee telat makan."],
  ["Favorite", "You're my fav person ever."],
  ["Miss", "Baru ketemu pun pas anterin kamu balik aku udah kangen lagi, JIRSS LACH"],
  ["Thanks", "Makasih udah mau dengerin cerita-cerita dan keluh kesahku selama 2 tahun ini(dr sblm ofc, hehe)."],
  ["Hug", "Kalau harimu berat, cini peyuk mass dulu."],
  ["Together", "Pelan-pelan aja gapapaa, kita ga lagi lomba kok, kita kejar dan kita tumbuh bareng-bareng."],
  ["Brave", "Kamu lebih kuat dari yang kamu kira. Terimakasih sudah jadi kuat"],
  ["Happy", "Semoga kamu selalu dikelilingi rasa bahagia meski dikondisi terberat dalam hidup kamu (ad ak kk, hehehe)."],
  ["Food", "Nanti kita hunting makanan yang enak lagi, yaa."],
  ["Memory", "Banyak bgt cerita-cerita receh yang udah kita tumpahkan bebeeyy, kalo ditulis bisa jadi buku tuh(xixixi)."],
  ["Prayer", "Namamu selalu ada dalam doaku."],
  ["Sorry", "Maaff yaa sayangg kalo aku sering nyebelin, dan bikin bebeeyy uring-uringan hehehehe..."],
  ["Always", "Susah maupun mudah, sedih maupun seneng aku mau jadi orang yg selalu ada disisi kamu."],
  ["Love", "I LOVE YOU, hari ini dan seterusnya."]
];

// Pengaturan musik MP3 lokal
const judulLagu = "Lagu untukmu";
const artisLagu = "buat Bebeeyy";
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
    border: 2px solid #a0b391;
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
    box-shadow: 0 8px 14px rgba(67, 82, 58, 0.18);
  }
  .atas { background: var(--pink-sedang); }
  .tengah { background: #a0b391; }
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
    box-shadow: 0 10px 24px rgba(67, 82, 58, 0.2);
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
    box-shadow: 0 10px 24px rgba(67, 82, 58, 0.15);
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
    box-shadow: 0 8px 18px rgba(67, 82, 58, 0.16);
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
    background: rgba(110, 45, 70, 0.88);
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

// Galeri folder foto (foto/<folder>/1.jpg sampai 10.jpg)
const gayaFolder = document.createElement("style");
gayaFolder.textContent = `
  .bagian .folder { position: relative; margin-top: 16px; padding: 18px 8px 12px; border-radius: 4px 14px 14px 14px; background: #ffb6c1; color: #43523a; }
  .bagian .folder::before { content: ""; position: absolute; left: 0; top: -10px; width: 45%; height: 12px; border-radius: 10px 10px 0 0; background: inherit; }
  .bagian .folder:nth-child(even) { background: #f4e7e1; }
  .bagian .folder:hover { background: #ffb6c1; }
  .folder b, .folder small { display: block; }
  .folder i { font-style: normal; font-size: 2rem; }
  #besar { flex-direction: column; gap: 14px; }
  #besar img { max-height: 75%; }
  #besar div { display: flex; gap: 12px; }
  #besar button { width: auto; padding: 0 22px; }
`;
document.head.appendChild(gayaFolder);

const layarBesar = buat("div", "", document.body);
layarBesar.id = "besar";
const fotoBesar = buat("img", "", layarBesar);
const navigasi = buat("div", "", layarBesar);
let daftarFoto = [];
let urutan = 0;

function tampilkanFoto(n) {
  urutan = (n + daftarFoto.length) % daftarFoto.length;
  fotoBesar.src = daftarFoto[urutan];
  layarBesar.style.display = "flex";
}

[["‹", -1], ["Tutup", 0], ["›", 1]].forEach(function (t) {
  buat("button", t[0], navigasi).onclick = function (e) {
    e.stopPropagation();
    if (t[1]) tampilkanFoto(urutan + t[1]);
    else layarBesar.style.display = "none";
  };
});
layarBesar.onclick = function (e) { if (e.target === layarBesar) layarBesar.style.display = "none"; };

let awalGeser = 0;
fotoBesar.ontouchstart = function (e) { awalGeser = e.touches[0].clientX; };
fotoBesar.ontouchend = function (e) {
  const jarak = e.changedTouches[0].clientX - awalGeser;
  if (Math.abs(jarak) > 40) tampilkanFoto(urutan + (jarak < 0 ? 1 : -1));
};

const isiGaleri = buat("div", "", bagianBaru("Kenangan kita 📸"));

function tampilkanFolder() {
  isiGaleri.textContent = "";
  const rak = buat("div", "", isiGaleri, "galeri");
  album.forEach(function (a) {
    const kartu = buat("button", "", rak, "folder");
    buat("i", a.ikon, kartu);
    buat("b", a.nama, kartu);
    buat("small", a.jumlah + " foto", kartu);
    kartu.onclick = function () { bukaFolder(a); };
  });
}

function bukaFolder(a) {
  isiGaleri.textContent = "";
  buat("p", a.ikon + " " + a.nama, isiGaleri);
  const kisi = buat("div", "", isiGaleri, "galeri");
  for (let n = 1; n <= a.jumlah; n++) {
    const kartu = buat("button", "", kisi, "polaroid");
    const gambar = buat("img", "", kartu);
    const alamat = "foto/" + a.folder + "/" + n + ".jpeg";
    gambar.alt = a.nama + " " + n;
    gambar.onerror = function () {
      const kosong = document.createElement("div");
      kosong.className = "kosong";
      kosong.textContent = "🌸";
      gambar.replaceWith(kosong);
    };
    gambar.src = alamat;
    kartu.onclick = function () {
      if (!kartu.querySelector("img")) return;
      daftarFoto = Array.from(kisi.querySelectorAll("img")).map(function (g) { return g.src; });
      tampilkanFoto(daftarFoto.indexOf(gambar.src));
    };
  }
  buat("button", "📁 Semua folder", isiGaleri).onclick = tampilkanFolder;
}
tampilkanFolder();

// Timeline
const garis = buat("div", "", bagianBaru("Perjalanan kita 🌷"), "garis");
momen.filter(function (m) { return m.tanggal !== "Ganti tanggal"; }).forEach(function (m) {
  buat("small", m.tanggal, garis);
  buat("h4", m.judul, garis);
  buat("p", m.isi, garis);
});

// Kuis
const kuis = buat("div", "", bagianBaru("Quizz Singkat"));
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
const bagianLain = Array.from(kejutan.querySelectorAll(":scope > .bagian"));
const bagianSurat = Array.from(kejutan.children).filter(function (el) {
  return !el.classList.contains("bagian");
});
const isiHalaman = [bagianSurat].concat(bagianLain.map(function (b) { return [b]; }));

// 2. Buat halamannya
const halaman = isiHalaman.map(function (isi) {
  const kotak = document.createElement("div");
  kotak.className = "halaman";
  isi.forEach(function (el) { kotak.appendChild(el); });
  kejutan.appendChild(kotak);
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
    box-shadow: 0 10px 24px rgba(67, 82, 58, 0.14);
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
    background: #a0b391;
    color: var(--kertas);
    box-shadow: 0 10px 24px rgba(67, 82, 58, 0.25);
  }
  .bagian #amplopCerita:hover { background: #a0b391; }
  #amplopCerita::before {
    content: "";
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 100px;
    background: #a0b391;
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
    background: #f4e7e1;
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
    filter: drop-shadow(0 14px 24px rgba(67, 82, 58, 0.2));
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
    border: 1.5px solid rgba(67, 82, 58, 0.14);
    box-shadow: 0 4px 10px rgba(67, 82, 58, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.45);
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
    box-shadow: 0 0 0 2.5px var(--kertas), 0 6px 14px rgba(67, 82, 58, 0.25);
    z-index: 5;
  }
  .bagian .mn-tile.terpilih {
    box-shadow: 0 0 0 3px var(--pink-tua), 0 0 14px rgba(214, 104, 142, 0.45), 0 6px 14px rgba(67, 82, 58, 0.22);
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
    background: #e8d9a8;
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
    box-shadow: 0 6px 16px rgba(67, 82, 58, 0.12);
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
    background: rgba(110, 45, 70, 0.62);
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
    box-shadow: 0 18px 36px rgba(100, 45, 65, 0.28);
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
    border: 1.5px solid rgba(67, 82, 58, 0.14);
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
  { bg: "#a0b391", fg: "#43523a" },
  { bg: "#ffb6c1", fg: "#43523a" },
  { bg: "#f4e7e1", fg: "#9a4a62" },
  { bg: "#f4e7e1", fg: "#9a4a62" },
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
    '<rect x="76" y="4" width="58" height="20" rx="5" fill="#43523a" stroke="#a0b391" stroke-width="1.4"/>' +
    '<rect x="81" y="7" width="12" height="12" rx="3" fill="#f4e7e1" opacity="0.55"/>' +
    '<rect x="72" y="21" width="66" height="8" rx="4" fill="#a0b391" stroke="#a0b391" stroke-width="1.2"/>' +
    '<path d="M82 29 L128 29 L128 60 C128 78 186 88 186 126 L186 266 C186 286 172 298 152 298 L58 298 C38 298 24 286 24 266 L24 126 C24 88 82 78 82 60 Z" fill="rgba(255, 253, 249, 0.6)" stroke="rgba(214, 104, 142, 0.45)" stroke-width="2.2"/>' +
    '<path d="M34 274 C36 286 46 291 60 291 L150 291 C164 291 174 286 176 274 C166 281 154 283 142 283 L68 283 C56 283 44 281 34 274 Z" fill="rgba(160, 179, 145, 0.65)"/>' +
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
  const kolom = idx % 4;
  const baris = Math.floor(idx / 4);
  const body = {
    idx: idx,
    judul: pesan[0],
    pesan: pesan[1],
    palet: palet,
    ikonSvg: ikonSvg,
    el: el,
    r: mnRadius,
    x: 54 + kolom * 34 + (Math.random() - 0.5) * 6,
    y: 266 - baris * 32 - Math.random() * 6,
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
      '<span class="mn-preview-dot" style="background:' + b.palet.bg + ';border:1px solid rgba(67, 82, 58,0.16);">' + b.ikonSvg + '</span>' +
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
  mnModalNo.textContent = b.judul;
  mnModalKartu.className = "mn-modal-kartu kertas-" + (idx % 6);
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
    // kartu langsung muncul, hanya jika masih di halaman mini notes
    if (halamanToples.classList.contains("aktif")) bukaModalMiniNotes(pilih);
    mnSedangKocok = false;
    mnShakeBtn.disabled = false;
  }, 940);
};

gambarPosisiTile();

// Sisipkan halaman Mini Notes tepat sebelum halaman terakhir
const posisi = halaman.length - 1;
buat("button", "Lanjut", halamanToples).onclick = function () {
  bukaHalaman(posisi + 1);
  taburBunga();
};
kejutan.insertBefore(halamanToples, halaman[posisi]);
halaman.splice(posisi, 0, halamanToples);

// Tampilkan halaman awal
bukaHalaman(0);

// =========================================================================

// ====== BACKSOUND (file: lagu.mp3) ======
const musikLatar = new Audio("lagu.mp3");
musikLatar.loop = true;

const tombolMusik = buat("button", "🎵", kejutan);
tombolMusik.style.cssText = "position:fixed;left:16px;bottom:16px;width:50px;height:50px;z-index:40";
tombolMusik.setAttribute("aria-label", "Putar atau hentikan musik");
tombolMusik.onclick = function () {
  if (musikLatar.paused) musikLatar.play();
  else musikLatar.pause();
};

const cekKunciLama = window.cekKunci;
window.cekKunci = function () {
  cekKunciLama();
  if (kejutan.style.display === "flex") musikLatar.play();
};

// ====== TAMPILAN MANIS: PINK + SAGE (ubah warna di sini) ======
const hurufManis = document.createElement("link");
hurufManis.rel = "stylesheet";
hurufManis.href = "https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap";
document.head.appendChild(hurufManis);

const gayaManis = document.createElement("style");
gayaManis.textContent = `
  :root { --sage-tua: #43523a; --sage-gelap: #43523a; --sage-muda: #f4e7e1; --pink-tua: #cf6f91; }
  body, #kejutan {
    background: radial-gradient(rgba(255,255,255,0.8) 3px, transparent 4px) 0 0 / 34px 34px,
      linear-gradient(180deg, #f4e7e1 0%, #f4e7e1 50%, #f4e7e1 100%);
  }
  body::before, body::after { position: fixed; z-index: -1; font-size: 3rem; pointer-events: none; }
  body::before { content: "🌷🌿"; top: 14px; left: 10px; }
  body::after { content: "🌿🌸"; bottom: 14px; right: 10px; }
  h1, h2, h3, .mn-bagian .mn-judul { font-family: "Dancing Script", cursive; color: #9a4a62; }
  .halaman .bagian { position: relative; margin-top: 22px; padding: 26px 16px 18px; box-sizing: border-box; border: 2px dashed #e9a8be; border-radius: 26px; background: rgba(255,255,255,0.82); box-shadow: 0 0 0 7px rgba(160, 179, 145,0.75), 0 12px 26px rgba(67, 82, 58,0.18); }
  .halaman .bagian::before { content: attr(data-hias); position: absolute; top: -22px; left: 0; right: 0; font-size: 1.7rem; }
  #surat { border: 2px dashed #e9a8be; border-radius: 22px; box-shadow: 0 0 0 7px rgba(160, 179, 145,0.75); }

  /* Kue: pink semua */
  .atas { background: #ffb6c1; }
  .tengah { background: #ee98b3; }
  .bawah { background: #dd7a9b; }
  .lilin span { background: repeating-linear-gradient(45deg, #fff 0 6px, #dd7a9b 6px 10px); }

  /* Amplop halaman terakhir: cokelat vintage */
  .bagian #amplopCerita, .bagian #amplopCerita:hover { background: #a97c55; }
  #amplopCerita::before { background: #8d6241; }
  #amplopCerita::after { background: #7d3b35; box-shadow: inset 0 0 0 5px #96504a; }
  .kertas { background: #efdfc4; border-color: #a97c55; color: #4f321d; }
`;
document.head.appendChild(gayaManis);

// Hiasan di atas kartu tiap halaman
const hiasan = ["📸🎀", "🌷🌿", "💘✨", "🫙🌸", "🎂💐"];
kejutan.querySelectorAll(".halaman .bagian").forEach(function (kartu, i) {
  kartu.dataset.hias = hiasan[i % hiasan.length];
});
// ====== FITUR TAMBAHAN ======
const gayaTambahan = document.createElement("style");
gayaTambahan.textContent = `
  .halaman > button.kembali { min-height: 40px; height: 40px; width: auto; padding: 0 20px; margin: -12px 0 20px; background: transparent; color: var(--sage-gelap); border: 1.5px solid var(--sage-sedang); }
  .halaman > button.kembali:hover { background: var(--sage-muda); }
  .hari-bersama { margin: 0 0 20px; padding: 14px; border-radius: 18px; background: var(--pink-muda); color: var(--pink-gelap); }
  .hari-bersama strong { display: block; font-size: 2.4rem; }
  .hati { position: fixed; z-index: 70; pointer-events: none; font-size: 1.3rem; }
`;
document.head.appendChild(gayaTambahan);

// 1. Tekan Enter untuk membuka
document.getElementById("kunci").addEventListener("keydown", function (e) {
  if (e.key === "Enter") window.cekKunci();
});

// 2. Penghitung hari sejak jadian (13 April 2025)
const sekarangIni = new Date();
const jumlahHari = Math.round((Date.UTC(sekarangIni.getFullYear(), sekarangIni.getMonth(), sekarangIni.getDate()) - Date.UTC(2025, 3, 13)) / 86400000);
const kotakHari = document.createElement("div");
kotakHari.className = "hari-bersama";
buat("strong", jumlahHari + " hari", kotakHari);
buat("span", "gakerasa yaa, kita sudah sejauh ini hadapin badainya bareng-bareng 🤍", kotakHari);
garis.parentNode.insertBefore(kotakHari, garis);

// 3. Tombol kembali di tiap halaman
halaman.forEach(function (kotak, i) {
  if (i === 0) return;
  buat("button", "← Kembali", kotak, "kembali").onclick = function () { bukaHalaman(i - 1); };
});

// 4. Ikon musik mengikuti status lagu
tombolMusik.textContent = "🔇";
musikLatar.addEventListener("play", function () { tombolMusik.textContent = "🎵"; });
musikLatar.addEventListener("pause", function () { tombolMusik.textContent = "🔇"; });

// 5. Hati kecil muncul setiap layar disentuh
document.addEventListener("pointerdown", function (e) {
  const hati = buat("span", "💗", document.body, "hati");
  hati.style.left = e.clientX - 10 + "px";
  hati.style.top = e.clientY - 10 + "px";
  hati.animate(
    [{ transform: "scale(0.5)", opacity: 1 }, { transform: "translateY(-60px) scale(1.4)", opacity: 0 }],
    { duration: 800, easing: "ease-out" }
  ).onfinish = function () { hati.remove(); };
});

// ====== TEMA SAGE + PINK + KREM ======
const gayaPalet = document.createElement("style");
gayaPalet.textContent = `
  body, #kejutan { background: radial-gradient(rgba(255,182,193,0.45) 3px, transparent 4px) 0 0 / 34px 34px, #f4e7e1; }
  button:not(#segel):not(.mn-tile):not(.polaroid):not(.folder):not(#amplopCerita):not(#mn-preview-btn):not(.kembali) { background: #ffb6c1; color: #43523a; font-weight: bold; box-shadow: 0 4px 0 #a0b391; }
  .bagian .folder:nth-child(odd) { background: #ffb6c1; color: #43523a; }
  .bagian .folder:nth-child(even) { background: #a0b391; color: #26301f; }
  .atas, .bawah { background: #ffb6c1; }
  .tengah { background: #a0b391; }
  .bagian #amplopCerita, .bagian #amplopCerita:hover { background: #a0b391; }
  #amplopCerita::before { background: #8a9d7b; }
  #amplopCerita::after { background: #ffb6c1; color: #43523a; box-shadow: inset 0 0 0 5px #f4e7e1; }
  #amplopCerita span { color: #26301f; }
  .kertas { background: #f4e7e1; border-color: #a0b391; color: #43523a; }
`;
document.head.appendChild(gayaPalet);

// ====== KARTU CATATAN: JUDUL, KERTAS BERMOTIF, TOMBOL × DAN SHAKE AGAIN ======
const gayaKartu = document.createElement("style");
gayaKartu.textContent = `
  .mn-modal-kartu { position: relative; font-family: "Patrick Hand", "Comic Sans MS", cursive; }
  .mn-modal-kartu .mn-modal-no { font-family: "Patrick Hand", cursive; font-size: 1.8rem; }
  .mn-modal-kartu .mn-modal-pesan { font-family: "Patrick Hand", cursive; font-size: 1.2rem; }
  .kertas-0 { background: repeating-linear-gradient(#fffdf9 0 27px, #f3c6cf 27px 28px); }
  .kertas-1 { background: linear-gradient(#dfe6d8 1px, transparent 1px) 0 0 / 20px 20px, linear-gradient(90deg, #dfe6d8 1px, #fffdf9 1px) 0 0 / 20px 20px; }
  .kertas-2 { background: radial-gradient(#ffb6c1 2px, transparent 3px) 0 0 / 22px 22px, #fff7f4; }
  .kertas-3 { background: repeating-linear-gradient(45deg, #ffe6ea 0 14px, #fff5f6 14px 28px); }
  .kertas-4 { background: repeating-linear-gradient(90deg, rgba(160,179,145,0.2) 0 18px, transparent 18px 36px), repeating-linear-gradient(rgba(160,179,145,0.2) 0 18px, transparent 18px 36px), #fffdf9; }
  .kertas-5 { background: repeating-linear-gradient(115deg, #ead7bd 0 3px, #eedec8 3px 7px); }
  #mn-modal .mn-silang { position: absolute; top: 8px; right: 8px; width: 34px; height: 34px; padding: 0; }
`;
document.head.appendChild(gayaKartu);
const hurufTulis = document.createElement("link");
hurufTulis.rel = "stylesheet";
hurufTulis.href = "https://fonts.googleapis.com/css2?family=Patrick+Hand&display=swap";
document.head.appendChild(hurufTulis);

const silang = buat("button", "×", mnModalKartu, "mn-silang");
silang.onclick = tutupModalMiniNotes;
mnTutupBtn.textContent = "Shake again!";
mnTutupBtn.onclick = function () { tutupModalMiniNotes(); mnShakeBtn.click(); };
// ====== KUIS WAJIB BENAR SEMUA SEBELUM LANJUT ======
const halamanKuis = kuis.closest(".halaman");
const tombolLanjutKuis = halamanKuis.querySelector(":scope > button:not(.kembali)");
tombolLanjutKuis.style.display = "none";
// beri jarak supaya tombol Kembali tidak tertimpa kartu kuis
halamanKuis.querySelector(":scope > .kembali").style.margin = "28px 0 20px";

const gayaNilai = document.createElement("style");
gayaNilai.textContent = `
  #nilaiKuis { position: fixed; inset: 0; z-index: 88; display: none; align-items: center; justify-content: center; }
  #nilaiKuis div { width: 240px; padding: 26px 16px; border-radius: 26px; border: 5px solid #fffdf9; color: #fff; text-align: center; font-size: 1.15rem; box-shadow: 0 14px 30px rgba(0,0,0,0.3); animation: nilaiMuncul 0.35s cubic-bezier(.3,1.8,.5,1); }
  #nilaiKuis b { display: block; font-size: 2.2rem; }
  #nilaiKuis i { display: block; font-style: normal; font-size: 4rem; }
  #nilaiKuis.benar { background: rgba(70,140,80,0.35); }
  #nilaiKuis.benar div { background: #4f8a57; }
  #nilaiKuis.salah { background: rgba(170,30,50,0.4); }
  #nilaiKuis.salah div { background: #b3263f; animation: nilaiGoyang 0.5s; }
  @keyframes nilaiMuncul { from { transform: scale(0.4); opacity: 0; } }
  @keyframes nilaiGoyang { 20%, 60% { transform: translateX(-18px); } 40%, 80% { transform: translateX(18px); } }
`;
document.head.appendChild(gayaNilai);
const nilaiKuis = buat("div", "", document.body);
nilaiKuis.id = "nilaiKuis";

function tampilkanNilai(betul, lanjutkan) {
  nilaiKuis.textContent = "";
  nilaiKuis.className = betul ? "benar" : "salah";
  const kartu = buat("div", "", nilaiKuis);
  buat("i", betul ? "🥰" : "🥺", kartu);
  buat("b", betul ? "✅ BENAR!" : "❌ SALAH WOIKK!", kartu);
  buat("span", betul ? "YEAAYY BENARR" : "Coba pilih yang lain yaa", kartu);
  nilaiKuis.style.display = "flex";
  setTimeout(function () {
    nilaiKuis.style.display = "none";
    lanjutkan();
  }, 1300);
}

// urutan letak jawaban, diacak setiap kali salah
let urutanJawaban = null;
function acakUrutan(lama) {
  const baru = lama.slice();
  do {
    for (let i = baru.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const simpan = baru[i];
      baru[i] = baru[j];
      baru[j] = simpan;
    }
  } while (baru.join() === lama.join()); // pastikan letaknya benar-benar berubah
  return baru;
}

tampilkanSoal = function () {
  kuis.textContent = "";
  if (nomor === soal.length) {
    tombolLanjutKuis.style.display = "";
    buat("p", "Yeayy, bener semuaa! 🥰 Sekarang boleh lanjut.", kuis);
    buat("button", "Ulangi kuis", kuis).onclick = function () { nomor = 0; urutanJawaban = null; tampilkanSoal(); };
    return;
  }
  if (!urutanJawaban) urutanJawaban = soal[nomor].pilihan.map(function (_, i) { return i; });
  buat("small", "Soal " + (nomor + 1) + " dari " + soal.length, kuis);
  buat("p", soal[nomor].tanya, kuis);
  urutanJawaban.forEach(function (i) {
    buat("button", soal[nomor].pilihan[i], kuis).onclick = function () {
      const betul = i === soal[nomor].benar;
      tampilkanNilai(betul, function () {
        if (betul) { nomor++; urutanJawaban = null; }
        else urutanJawaban = acakUrutan(urutanJawaban);
        tampilkanSoal();
      });
    };
  });
};

// layar pembuka kuis
nomor = 0;
kuis.textContent = "";
buat("p", "okeii, sebelum lanjut ke slide selanjutnya bebeeyy selesaiin quizz ini duluu yaww, kalo udah bener semua baru bisa lanjut ke slide selanjutnya", kuis);
buat("button", "Lets Gooooooooooo", kuis).onclick = function () { tampilkanSoal(); };

// ====== KERTAS MINI NOTES: BERMOTIF + LELEHAN JATUH DARI ATAS (di luar kertas) ======
function gambarLeleh(lebar, tinggi, isi) {
  const svg = "<svg xmlns='http://www.w3.org/2000/svg' width='" + lebar + "' height='" + tinggi + "'><g fill='#ff9fb8'>" + isi + "</g></svg>";
  return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
}
// krim bagian atas
const lelehAtas = gambarLeleh(96, 40, "<path d='M0 0H96V24C90 24 90 38 83 38S76 24 66 24S56 33 48 33S40 23 30 23S22 39 15 39S8 24 0 24Z'/>");
// aliran di sisi kiri dan kanan, panjangnya beda supaya alami
const lelehKiri = gambarLeleh(18, 230, "<path d='M0 0H18V12C12 20 13 40 13 70V150C18 160 17 176 9 176S0 162 5 150V70C5 45 0 40 0 20Z'/><circle cx='9' cy='200' r='6'/>");
const lelehKanan = gambarLeleh(18, 170, "<path d='M18 0H0V12C6 20 5 36 5 55V100C0 110 1 126 9 126S18 112 13 100V55C13 40 18 36 18 20Z'/><circle cx='9' cy='150' r='5'/>");
const gayaKertasNotes = document.createElement("style");
gayaKertasNotes.textContent = `
  .halaman .bagian.mn-bagian {
    margin-top: 68px;
    padding: 30px 18px 24px;
    border: 3px solid #ff9fb8;
    background:
      repeating-linear-gradient(90deg, rgba(160,179,145,0.22) 0 16px, transparent 16px 32px),
      repeating-linear-gradient(rgba(255,182,193,0.28) 0 16px, transparent 16px 32px),
      #fff8f2;
  }
  .halaman .bagian.mn-bagian::after {
    content: "";
    position: absolute;
    top: -30px;
    bottom: 0;
    left: -17px;
    right: -17px;
    pointer-events: none;
    background:
      ${lelehAtas} 17px 0 / 96px 40px repeat-x,
      ${lelehKiri} left 8px / 18px 230px no-repeat,
      ${lelehKanan} right 8px / 18px 170px no-repeat;
    border-radius: 34px 34px 0 0;
    /* potong bagian tengah supaya krim tidak menodai isi kertas */
    clip-path: polygon(0 0, 100% 0, 100% 100%, calc(100% - 18px) 100%, calc(100% - 18px) 40px, 18px 40px, 18px 100%, 0 100%);
  }
  .halaman .bagian.mn-bagian::before { top: -66px; }
  .mn-bagian .mn-judul, .mn-bagian .mn-subjudul { padding: 4px 12px; border-radius: 14px; background: rgba(255,253,249,0.93); }
`;
document.head.appendChild(gayaKertasNotes);