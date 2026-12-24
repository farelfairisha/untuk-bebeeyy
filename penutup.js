// ====== PENUTUP: TIUP LILIN + KUPON PHOTOBOOTH ======
// Muncul setelah surat terakhir dibuka. Pasang PALING BAWAH, setelah amplop.js.
(function () {
  const gayaPenutup = document.createElement("style");
  gayaPenutup.textContent = `
    #penutup { position: fixed; inset: 0; z-index: 80; display: none; flex-direction: column; align-items: center; justify-content: safe center; overflow-y: auto; padding: 32px 22px; box-sizing: border-box; background: #f4e7e1; color: #43523a; text-align: center; }
    #penutup > * { flex-shrink: 0; }
    #penutup .lilin { margin-top: 40px; }
    #penutup .lilin span { cursor: pointer; }
    #penutup .lilin span::after { content: ""; position: absolute; inset: -34px -11px 0; }
    #penutup .lilin span::before { transition: opacity 0.6s ease; }
    #penutup .lilin span.padam::before { animation: none; opacity: 0; }
    #penutup p { max-width: 320px; line-height: 1.7; }
    #penutup { background: radial-gradient(#ffb6c1 4px, transparent 5px) 0 0 / 36px 36px, #f4e7e1; }
    #penutup > :not(.hiasan) { position: relative; z-index: 1; }
    #penutup > p { padding: 10px 16px; border-radius: 18px; background: rgba(255,253,249,0.92); }
    #penutup .hiasan { position: fixed; inset: 0; pointer-events: none; overflow: hidden; }
    #penutup .hiasan span { position: absolute; font-size: 2rem; animation: melayang 3s ease-in-out infinite alternate; }
    #penutup .bendera { position: absolute; top: 0; left: 0; right: 0; height: 30px; background: linear-gradient(135deg, #7b1e3a 25%, transparent 25%) 0 0 / 36px 60px, linear-gradient(225deg, #7b1e3a 25%, transparent 25%) 0 0 / 36px 60px, linear-gradient(#ffb6c1, #ffb6c1) 0 0 / 100% 4px no-repeat; }
    @keyframes melayang { to { transform: translateY(-18px) rotate(12deg); } }
    #penutup .kupon { display: flex; width: 100%; max-width: 340px; min-height: 165px; margin: 10px 0 8px; border: 3px solid #7b1e3a; border-radius: 10px; overflow: hidden; box-shadow: 0 10px 22px rgba(123,30,58,0.35); }
    .kupon .kiri { display: flex; flex-direction: column; justify-content: center; gap: 6px; width: 42%; padding: 10px 6px; background: #7b1e3a; color: #ffe3e8; border-right: 3px dashed #ffb6c1; font-size: 0.75rem; }
    .kupon .kiri b { font-family: "Dancing Script", cursive; font-size: 1.7rem; }
    .kupon .kanan { position: relative; display: flex; flex: 1; flex-direction: column; justify-content: center; align-items: center; gap: 10px; padding: 14px 8px; background: #ffdbe2; color: #7b1e3a; }
    .kupon .kanan strong { padding: 8px 10px; border: 2px solid #ffb6c1; outline: 3px solid #7b1e3a; border-radius: 6px; background: #7b1e3a; color: #fff; font-size: 0.95rem; line-height: 1.4; }
    .kupon .kanan i { position: absolute; font-style: normal; font-size: 1.3rem; }
    body > .bunga { z-index: 90; }
    #penutup > p.harapan { position: relative; margin: 34px 0 20px; padding: 30px 22px 24px; border: 2px solid #7b1e3a; outline: 6px solid #ffb6c1; border-radius: 14px; background: repeating-linear-gradient(#fff3d9 0 29px, #f3b8c4 29px 30px); color: #7b1e3a; font-family: "Patrick Hand", "Comic Sans MS", cursive; font-size: 1.25rem; line-height: 30px; box-shadow: 0 12px 24px rgba(123,30,58,0.25); }
    p.harapan::before { content: "🌷🎀🌷"; position: absolute; top: -22px; left: 0; right: 0; font-size: 1.6rem; }
    p.harapan::after { content: "✨💗✨"; position: absolute; bottom: -18px; left: 0; right: 0; font-size: 1.3rem; }
    body > .hati { z-index: 95; }
    #penutup .tingkat { position: relative; height: 54px; border: none; background: radial-gradient(circle, #fff 2.5px, transparent 3px) 4px 34px / 22px 22px repeat-x, #ffb6c1; }
    #penutup .tingkat.atas { width: 140px; }
    #penutup .tingkat.tengah { width: 205px; background-color: #a0b391; }
    #penutup .tingkat.bawah { width: 270px; background-color: #e98aa6; }
    #penutup .tingkat::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 22px; border-radius: 16px 16px 0 0; background: linear-gradient(#fffdf9, #fffdf9) 0 0 / 100% 11px no-repeat, radial-gradient(circle at 50% 0, #fffdf9 10px, transparent 11px) 0 10px / 22px 14px repeat-x; }
    #penutup .tingkat::after { position: absolute; left: 0; right: 0; bottom: 3px; font-size: 1rem; letter-spacing: 8px; white-space: nowrap; overflow: hidden; }
    #penutup .tingkat.atas::after { content: "🍓🍓🍓"; }
    #penutup .tingkat.tengah::after { content: "🌸🎀🌸🎀"; }
    #penutup .tingkat.bawah::after { content: "💗🌷💗🌷💗🌷"; }
    #penutup .piring { width: 310px; max-width: 100%; height: 16px; border-radius: 50%; background: #fffdf9; border-bottom: 5px solid #7b1e3a; box-shadow: 0 10px 16px rgba(123,30,58,0.25); }
  `;
  document.head.appendChild(gayaPenutup);

  const layar = buat("div", "", document.body);
  layar.id = "penutup";

  function mulai() {
    layar.textContent = "";
    layar.style.display = "flex";
    layar.scrollTop = 0;
    const hiasan = buat("div", "", layar, "hiasan");
    buat("div", "", hiasan, "bendera");
    [["🎈", 6, 12], ["🎀", 80, 10], ["🧸", 4, 46], ["🎁", 84, 40], ["💗", 10, 70], ["🎈", 82, 68], ["🌷", 5, 88], ["🧁", 80, 87]].forEach(function (h, i) {
      const el = buat("span", h[0], hiasan);
      el.style.left = h[1] + "%";
      el.style.top = h[2] + "%";
      el.style.animationDelay = -i * 0.4 + "s";
    });
    const judulWish = buat("h2", "Sebelum ditutup, make a wish dulu yaa sayangg🎂", layar);
    const petunjuk = buat("p", "Pejamkan mata dulu, lalu ucapkan semua doa-doa baikmu ditahun ini, lalu pencet lilinnya satu per satu.", layar);
    const lilin = buat("div", "", layar, "lilin");
    let sisa = 3;
    for (let i = 0; i < 3; i++) {
      const batang = buat("span", "", lilin);
      batang.onclick = function () {
        if (batang.classList.contains("padam")) return;
        batang.classList.add("padam");
        sisa--;
        if (sisa === 0) setTimeout(transisi, 900);
      };
    }
    ["atas", "tengah", "bawah"].forEach(function (k) { buat("div", "", layar, "tingkat " + k); });
    buat("div", "", layar, "piring");

    // tampilan lama memudar dulu, lalu isi baru muncul satu per satu
    function transisi() {
      const lama = Array.from(layar.children).filter(function (el) { return el !== hiasan; });
      lama.forEach(function (el) {
        el.animate(
          [{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(-18px)" }],
          { duration: 600, easing: "ease-in", fill: "forwards" }
        );
      });
      setTimeout(function () {
        lama.forEach(function (el) { el.getAnimations().forEach(function (a) { if (a.effect.getTiming().fill === "forwards") a.cancel(); }); });
        selesai();
        layar.scrollTop = 0;
        Array.from(layar.children).filter(function (el) { return el !== hiasan; }).forEach(function (el, i) {
          el.animate(
            [{ opacity: 0, transform: "translateY(28px)" }, { opacity: 1, transform: "translateY(0)" }],
            { duration: 900, delay: i * 160, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" }
          );
        });
        setTimeout(ledakanBunga, 900);
      }, 620);
    }

    function selesai() {
      petunjuk.className = "harapan";
      judulWish.remove();
      // balon terbang dari bawah ke atas tanpa henti, di belakang kue dan kupon
      for (let i = 0; i < 18; i++) {
        const balon = buat("span", "🎈", hiasan);
        balon.style.cssText = "left:" + Math.random() * 92 + "%;top:100%;animation:none;font-size:" + (26 + Math.random() * 26) + "px;filter:hue-rotate(" + [0, -40, 300][i % 3] + "deg)";
        const lama = 5000 + Math.random() * 4000;
        balon.animate(
          [{ transform: "translate(0, 0)" }, { transform: "translate(" + (Math.random() * 60 - 30) + "px, " + -(window.innerHeight + 140) + "px)" }],
          { duration: lama, delay: 600 + Math.random() * 4000, iterations: Infinity }
        );
      }
      petunjuk.textContent = "Semoga semua doa yang bebeyy panjatkan bisa segera terkabul yaa sayangg. aminnn..... Jikalau salah satunya tentang kita, aku bakal bantu wujudin. Happy birthday, Bebeeyy 🤍🤍";
      const kupon = buat("div", "", layar, "kupon");
      const kiri = buat("div", "", kupon, "kiri");
      buat("span", "Happy Birthday", kiri);
      buat("b", "Bebeeyy", kiri);
      buat("span", "25 . 12 . 26", kiri);
      const kanan = buat("div", "", kupon, "kanan");
      kanan.insertAdjacentHTML("beforeend", '<svg width="56" height="46" viewBox="0 0 56 46" fill="none" stroke="#7b1e3a" stroke-width="3" stroke-linejoin="round"><path d="M4 12h11l5-8h16l5 8h11v30H4z"/><circle cx="28" cy="26" r="11"/><circle cx="28" cy="26" r="4" fill="#7b1e3a"/></svg>');
      const judul = buat("strong", "VOUCHER", kanan);
      buat("br", "", judul);
      judul.appendChild(document.createTextNode("PHOTO BOOTH"));
      [["top:4px;left:4px"], ["top:4px;right:4px"], ["bottom:4px;left:4px"], ["bottom:4px;right:4px"]].forEach(function (p) {
        buat("i", "🌸", kanan).style.cssText = p[0];
      });
      buat("p", "Voucher ini buat photobooth ulang tahun Bebeeyy, dipakai pas kita bisa jalan bareng. Screenshot dulu yaa! 🤍", layar);
      buat("button", "Tutup 💌", layar).onclick = function () { layar.style.display = "none"; };
    }
  }

  // Tombol penutup baru muncul setelah surat terakhir dibuka
  const pengamat = new MutationObserver(function () {
    if (!akhir.querySelector(".kertas")) return;
    pengamat.disconnect();
    const tombol = document.createElement("button");
    tombol.textContent = "Satu permintaan terakhir 🎂";
    tombol.onclick = mulai;
    akhir.after(tombol);
    tombol.style.cssText = "height:auto;min-height:50px;flex-shrink:0;margin-top:20px";
  });
  pengamat.observe(akhir, { childList: true });
})();

// ====== LOVE MENYEBAR SETIAP LAYAR DIPENCET (semua halaman) ======
const jumlahLoveTambahan = 6; // naikkan atau turunkan sesukamu
document.addEventListener("pointerdown", function (e) {
  const macam = ["💗", "💖", "💕", "🤍"];
  for (let i = 0; i < jumlahLoveTambahan; i++) {
    const love = buat("span", macam[i % macam.length], document.body, "hati");
    love.style.left = e.clientX - 10 + "px";
    love.style.top = e.clientY - 10 + "px";
    love.style.fontSize = 12 + Math.random() * 14 + "px";
    const sudut = (Math.PI * 2 * i) / jumlahLoveTambahan;
    const jauh = 40 + Math.random() * 35;
    love.animate(
      [
        { transform: "translate(0, 0) scale(0.4)", opacity: 1 },
        { transform: "translate(" + Math.cos(sudut) * jauh + "px, " + (Math.sin(sudut) * jauh - 30) + "px) scale(1.1)", opacity: 0 }
      ],
      { duration: 800, easing: "ease-out", fill: "forwards" }
    ).onfinish = function () { love.remove(); };
  }
});