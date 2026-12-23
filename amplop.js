// ====== AMPLOP JELI (amplop surat awal + amplop cerita terakhir) ======
(function () {
  const gayaJeli = document.createElement("style");
  gayaJeli.textContent = `
    #amplop.jeli { width: 280px; height: auto; background: none; box-shadow: none; }
    .halaman .bagian #amplopCerita.jeli { display: block; width: 100%; max-width: 280px; height: auto; margin: 24px auto 4px; padding: 0; border: none; background: none; box-shadow: none; overflow: visible; transform: none; }
    #amplopCerita.jeli::before, #amplopCerita.jeli::after { content: none; }
    #amplopCerita.jeli span { position: static; display: block; margin-top: 16px; color: #5c3d22; }
    #kejutan .kertas { color: #3f2a17; border: 1px solid #8a673f; border-radius: 4px; background: radial-gradient(ellipse at 15% 20%, rgba(105,68,30,0.22), transparent 35%), radial-gradient(ellipse at 85% 75%, rgba(105,68,30,0.25), transparent 30%), radial-gradient(ellipse at 70% 10%, rgba(105,68,30,0.15), transparent 25%), #d9bd92; box-shadow: inset 0 0 36px rgba(92,58,25,0.55), 0 8px 18px rgba(67,45,25,0.3); }
    .amplop-gambar { display: block; width: 100%; overflow: visible; cursor: pointer; transform-origin: 50% 90%; animation: jeli 1.6s ease-in-out infinite; filter: drop-shadow(0 10px 10px rgba(67,82,58,0.3)); -webkit-tap-highlight-color: transparent; }
    .amplop-gambar.buka { animation: jeliBuka 0.8s ease-in forwards; }
    @keyframes jeli {
      0%, 100% { transform: rotate(-6deg) scale(1, 1); }
      25% { transform: rotate(-6deg) scale(1.09, 0.87); }
      50% { transform: translateY(-8px) rotate(-6deg) scale(0.92, 1.1); }
      70% { transform: rotate(-6deg) scale(1.04, 0.96); }
      85% { transform: rotate(-6deg) scale(0.98, 1.02); }
    }
    @keyframes jeliBuka {
      0% { transform: rotate(-6deg) scale(1); opacity: 1; }
      30% { transform: rotate(-6deg) scale(1.15, 0.8); opacity: 1; }
      60% { transform: translateY(-20px) rotate(3deg) scale(0.9, 1.15); opacity: 1; }
      100% { transform: translateY(-90px) rotate(0deg) scale(1.2); opacity: 0; }
    }
  `;
  document.head.appendChild(gayaJeli);

  // Warna amplop (ubah di sini kalau mau ganti)
  const pink = { dasar: "#f3a9c0", kiri: "#ee9ab4", kanan: "#e78ca9", bawah: "#f7b5c9", tutup: "#fbc6d6", garis: "#c96a89", ranting: "#5f7a4c", bunga: "#fffdf9", segel: "#7f9a6b", tepi: "#a0b391", hati: "#fff9fc" };
  const cokelat = { dasar: "#b08a62", kiri: "#a37d56", kanan: "#96714c", bawah: "#b9946b", tutup: "#c6a37a", garis: "#6d4c2f", ranting: "#5c4a2a", bunga: "#ead9b5", segel: "#7a2f28", tepi: "#8f443a", hati: "#ead9b5" };

  // noda, bintik, lipatan, dan sobekan untuk kesan usang
  const usang =
    '<g fill="#5a3a1c">' +
      '<ellipse cx="42" cy="140" rx="30" ry="20" opacity="0.14"/><ellipse cx="232" cy="38" rx="24" ry="17" opacity="0.13"/>' +
      '<circle cx="214" cy="146" r="17" fill="none" stroke="#5a3a1c" stroke-width="3" opacity="0.2"/>' +
      '<g opacity="0.4"><circle cx="24" cy="44" r="2"/><circle cx="68" cy="22" r="1.3"/><circle cx="96" cy="158" r="2.2"/><circle cx="183" cy="128" r="1.5"/><circle cx="254" cy="92" r="2"/><circle cx="201" cy="20" r="1.2"/><circle cx="55" cy="100" r="1.4"/><circle cx="160" cy="166" r="1.6"/></g>' +
    '</g>' +
    '<path d="M20 160 L62 134 M222 62 L258 30 M180 172 L196 150" stroke="#e6cfa8" stroke-width="1.2" opacity="0.6" fill="none"/>' +
    '<rect x="6" y="6" width="268" height="168" rx="4" fill="none" stroke="#5a3a1c" stroke-width="8" opacity="0.18"/>' +
    '<path d="M2 58 L11 64 L2 71 Z M278 118 L268 125 L278 131 Z M108 178 L114 170 L121 178 Z" fill="#6d4c2f"/>';

  function buatGambar(w, tambahan) {
    return '<svg class="amplop-gambar" viewBox="0 0 280 180" aria-hidden="true">' +
      '<rect x="2" y="2" width="276" height="176" rx="5" fill="' + w.dasar + '"/>' +
      '<path d="M2 2 L140 100 L2 178 Z" fill="' + w.kiri + '"/>' +
      '<path d="M278 2 L140 100 L278 178 Z" fill="' + w.kanan + '"/>' +
      '<path d="M2 178 L140 84 L278 178 Z" fill="' + w.bawah + '"/>' +
      '<path d="M2 2 L140 104 L278 2 Z" fill="' + w.tutup + '"/>' +
      '<path d="M2 2 L140 104 L278 2 M2 178 L116 94 M278 178 L164 94" fill="none" stroke="' + w.garis + '" stroke-width="1.5"/>' +
      (tambahan || "") +
      '<path d="M140 100 Q136 76 142 52 M139 78 L122 64 M140 68 L158 56" fill="none" stroke="' + w.ranting + '" stroke-width="2.5" stroke-linecap="round"/>' +
      '<path d="M139 84 Q122 88 116 76 Q132 72 139 84 Z M140 80 Q156 84 165 73 Q149 66 140 80 Z" fill="' + w.ranting + '"/>' +
      '<g fill="' + w.bunga + '"><circle cx="122" cy="62" r="5"/><circle cx="113" cy="66" r="4"/><circle cx="142" cy="48" r="6"/><circle cx="132" cy="52" r="4"/><circle cx="153" cy="46" r="4"/><circle cx="159" cy="56" r="5"/><circle cx="169" cy="51" r="4"/></g>' +
      '<circle cx="140" cy="106" r="24" fill="' + w.segel + '" stroke="' + w.tepi + '" stroke-width="4"/>' +
      '<path d="M140 117 C130 110 127 105 130 100 C133 96 138 97 140 101 C142 97 147 96 150 100 C153 105 150 110 140 117 Z" fill="' + w.hati + '"/>' +
    '</svg>';
  }

  // ====== EFEK KETIK (tulisan muncul sedikit demi sedikit) ======
  const jedaHuruf = 40; // milidetik per huruf, makin besar makin pelan

  function ketik(wadah) {
    const huruf = [];
    wadah.querySelectorAll("p").forEach(function (p) {
      const teks = p.textContent;
      p.textContent = "";
      teks.split(" ").forEach(function (kata, i) {
        if (i) p.appendChild(document.createTextNode(" "));
        const bungkus = document.createElement("span");
        bungkus.style.whiteSpace = "nowrap";
        Array.from(kata).forEach(function (h) {
          const s = document.createElement("span");
          s.textContent = h;
          s.style.visibility = "hidden";
          bungkus.appendChild(s);
          huruf.push(s);
        });
        p.appendChild(bungkus);
      });
    });

    let n = 0;
    let waktu;
    function lanjut() {
      if (n >= huruf.length) return;
      const s = huruf[n++];
      s.style.visibility = "visible";
      s.scrollIntoView({ block: "nearest" });
      const tanda = /[.,!?]/.test(s.textContent);
      waktu = setTimeout(lanjut, tanda ? jedaHuruf * 6 : jedaHuruf);
    }
    waktu = setTimeout(lanjut, 700);

    // pencet kertasnya kalau mau langsung tampil semua
    wadah.addEventListener("click", function () {
      clearTimeout(waktu);
      n = huruf.length;
      huruf.forEach(function (s) { s.style.visibility = "visible"; });
    });
  }

  // 1. Amplop surat awal
  const amplop = document.getElementById("amplop");
  amplop.classList.add("jeli");
  amplop.innerHTML = '<div role="button" tabindex="0" aria-label="Buka surat">' + buatGambar(pink) + "</div>";
  document.getElementById("catatan").textContent = "pencet amplopnya untuk buka surat";

  let sedangTerbuka = false;
  let sudahDiketik = false;
  function buka() {
    if (sedangTerbuka) return;
    sedangTerbuka = true;
    amplop.querySelector("svg").classList.add("buka");
    bukaSurat();
    // efek ketik cukup sekali, waktu pertama dibuka
    if (!sudahDiketik) {
      sudahDiketik = true;
      setTimeout(function () { ketik(document.getElementById("surat")); }, 800);
    }
  }

  // Tombol tutup surat: surat disembunyikan, amplop muncul lagi
  const tombolTutup = document.createElement("button");
  tombolTutup.textContent = "Tutup surat 💌";
  tombolTutup.style.cssText = "width:auto;padding:0 24px;margin-bottom:8px";
  document.getElementById("surat").appendChild(tombolTutup);
  tombolTutup.addEventListener("click", function () {
    setTimeout(function () {
      document.getElementById("surat").style.display = "none";
      amplop.classList.remove("terbuka");
      amplop.querySelector("svg").classList.remove("buka");
      amplop.style.display = "";
      document.getElementById("catatan").style.display = "";
      sedangTerbuka = false;
    }, 0);
  });
  amplop.firstChild.onclick = buka;
  amplop.firstChild.onkeydown = function (e) {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); buka(); }
  };

  // 2. Amplop cerita di halaman terakhir
  const klikTombolAkhir = tombolAkhir.onclick;
  tombolAkhir.onclick = function () {
    klikTombolAkhir.call(this);
    const cerita = document.getElementById("amplopCerita");
    const bukaCerita = cerita.onclick;
    cerita.classList.add("jeli");
    cerita.insertAdjacentHTML("afterbegin", buatGambar(cokelat, usang));
    let kertas = null;
    function bukaAmplopCerita() {
      cerita.onclick = null;
      cerita.querySelector("svg").classList.add("buka");
      setTimeout(function () {
        if (kertas) {
          // sudah pernah dibuka: tampilkan lagi tanpa efek ketik
          cerita.remove();
          kertas.style.display = "";
          return;
        }
        bukaCerita();
        kertas = akhir.querySelector(".kertas");
        ketik(kertas);
        const tutup = document.createElement("button");
        tutup.textContent = "Tutup surat 💌";
        tutup.style.cssText = "width:auto;padding:0 24px;margin-top:8px";
        kertas.appendChild(tutup);
        tutup.addEventListener("click", function () {
          kertas.style.display = "none";
          cerita.querySelector("svg").classList.remove("buka");
          akhir.appendChild(cerita);
          cerita.onclick = bukaAmplopCerita;
        });
      }, 750);
    }
    cerita.onclick = bukaAmplopCerita;
  };
})();