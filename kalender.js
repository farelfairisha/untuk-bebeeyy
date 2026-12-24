// ====== KALENDER DESEMBER (muncul setelah surat pertama) ======
// Pasang SETELAH tambahan.js
(function () {
  const gaya = document.createElement("style");
  gaya.textContent = `
    .kal-foto { display: block; max-width: 70%; max-height: 220px; margin: 0 auto 8px; filter: drop-shadow(0 8px 10px rgba(67,82,58,0.3)); }
    .kal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; font-size: 0.9rem; }
    .kal-grid span { display: flex; align-items: center; justify-content: center; aspect-ratio: 1; border-radius: 50%; }
    .kal-grid .hari { font-weight: bold; color: #9a4a62; }
    .kal-grid .minggu { color: #c4405f; }
    .kal-grid .ultah { position: relative; background: #ffb6c1; color: #7b1e3a; font-weight: bold; box-shadow: 0 0 0 3px #7b1e3a; animation: kalDenyut 0.9s infinite alternate; }
    .kal-grid .ultah::after { content: "🎂"; position: absolute; top: -14px; right: -8px; font-size: 1.1rem; }
    .halaman .bagian.kal-kartu { background: radial-gradient(#ffb6c1 3px, transparent 4px) 0 0 / 26px 26px, repeating-linear-gradient(45deg, #fff6f2 0 18px, #f4e7e1 18px 36px); }
    .kal-kartu h3.kal-judul { display: inline-block; margin: 8px 0 12px; padding: 4px 22px; border-radius: 999px; background: #a0b391; color: #fffdf9; font-size: 2.3rem; font-weight: 700; box-shadow: 0 4px 0 #ffb6c1; }
    .kal-kartu .kal-grid { padding: 10px 6px; border-radius: 16px; background: rgba(255,253,249,0.95); }
    .kal-kartu > p { padding: 8px 12px; border-radius: 14px; background: rgba(255,253,249,0.95); }
    .kal-grid .ultah { cursor: pointer; }
    #kalPopup { position: fixed; inset: 0; z-index: 85; display: none; align-items: center; justify-content: center; padding: 24px; background: rgba(67,82,58,0.65); }
    #kalPopup > div { max-width: 300px; padding: 26px 20px 20px; border: 3px dashed #ffb6c1; border-radius: 22px; background: #fffdf9; color: #43523a; text-align: center; line-height: 1.6; animation: muncul 0.4s ease-out; }
    #kalPopup b { display: block; margin-bottom: 8px; font-size: 1.4rem; color: #9a4a62; }
    #kalPopup i { display: block; font-style: normal; font-size: 3rem; }
    @keyframes kalDenyut { to { transform: scale(1.18); } }
  `;
  document.head.appendChild(gaya);

  const kotak = document.createElement("div");
  kotak.className = "halaman";
  const kartu = buat("div", "", kotak, "bagian kal-kartu");
  kartu.dataset.hias = "🎈🎀";

  // foto masa kecil (tanpa background), simpan sebagai foto/kecil.png
  const foto = buat("img", "", kartu, "kal-foto");
  foto.alt = "Bebeeyy waktu kecil";
  foto.onerror = function () { foto.remove(); };
  foto.src = "foto/kecil.png";

  buat("h3", "Desember 2026", kartu, "kal-judul");
  const grid = buat("div", "", kartu, "kal-grid");
  ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].forEach(function (h, i) {
    buat("span", h, grid, i === 0 ? "hari minggu" : "hari");
  });
  buat("span", "", grid); // 1 Desember 2026 jatuh hari Selasa
  buat("span", "", grid);
  for (let t = 1; t <= 31; t++) {
    const kelas = t === 25 ? "ultah" : (t + 1) % 7 === 0 ? "minggu" : "";
    const sel = buat("span", t, grid, kelas);
    if (t === 25) sel.onclick = bukaKejutan25;
  }
  buat("p", "Coba pencet tanggal 25 🤍", kartu);

  // pop-up saat tanggal 25 dipencet (ubah kalimatnya di sini)
  const popup = buat("div", "", document.body);
  popup.id = "kalPopup";
  const isi = buat("div", "", popup);
  buat("i", "🎂", isi);
  buat("b", "Hari spesialnya Bebeeyy!", isi);
  buat("span", "25 Desember: hari lahirnya orang kesayanganku. Selamat ulang tahun, sayangg 🤍", isi);
  buat("button", "Tutup 💌", isi).onclick = function () { popup.style.display = "none"; };

  function bukaKejutan25() {
    popup.style.display = "flex";
    taburBunga();
  }

  // sisipkan sebagai halaman kedua
  buat("button", "Lanjut", kotak);
  buat("button", "← Kembali", kotak, "kembali");
  kejutan.insertBefore(kotak, halaman[1]);
  halaman.splice(1, 0, kotak);

  // atur ulang tombol pindah halaman karena urutannya bergeser
  halaman.forEach(function (h) {
    h.querySelectorAll(":scope > button").forEach(function (tombol) {
      tombol.onclick = function () {
        const i = halaman.indexOf(h);
        if (tombol.classList.contains("kembali")) return bukaHalaman(i - 1);
        bukaHalaman((i + 1) % halaman.length);
        taburBunga();
      };
    });
  });
})();