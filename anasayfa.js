document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // SABİT İLİŞKİ SAYACI (Modern & Büyük)
  // =====================================

  const baslangicTarihi = new Date(2022, 5, 20);
  const bitisTarihi = new Date(2026, 4, 7);

  const toplamGun = Math.round(
    (Date.UTC(
      bitisTarihi.getFullYear(),
      bitisTarihi.getMonth(),
      bitisTarihi.getDate()
    ) -
    Date.UTC(
      baslangicTarihi.getFullYear(),
      baslangicTarihi.getMonth(),
      baslangicTarihi.getDate()
    )) / 86400000
  );

  const sayacContainer = document.createElement("section");
  sayacContainer.id = "together-duration";
  sayacContainer.innerHTML = `
    <div class="duration-card">
      <div class="duration-label">Birlikte Geçirdiğimiz Zaman</div>

      <div id="duration">
        <span class="duration-number">${toplamGun.toLocaleString("tr-TR")}</span>
        <span class="duration-unit">Gün</span>
      </div>

      <div class="duration-badges">
        <div class="duration-badge">
          <strong>3</strong>
          <small>Yıl</small>
        </div>
        <div class="duration-badge">
          <strong>10</strong>
          <small>Ay</small>
        </div>
        <div class="duration-badge">
          <strong>17</strong>
          <small>Gün</small>
        </div>
      </div>

      <p class="duration-dates">20 Haziran 2022 — 7 Mayıs 2026</p>
    </div>
  `;

  const gallerySection = document.getElementById("gallery");
  if (gallerySection) {
    gallerySection.parentNode.insertBefore(sayacContainer, gallerySection);
  }


  // =====================================
  // HERO YAZI ANİMASYONU
  // =====================================

  const heroTitle = document.querySelector(".hero-content h1");

  if (heroTitle) {
    const titleText = heroTitle.textContent;
    heroTitle.textContent = "";

    let index = 0;

    function typeWriter() {
      if (index < titleText.length) {
        heroTitle.textContent += titleText.charAt(index);
        index++;
        setTimeout(typeWriter, 120);
      }
    }

    typeWriter();
  }


  // =====================================
  // KALP PARÇACIK ANİMASYONU DURDURULDU
  // =====================================

  const canvas = document.getElementById("background-canvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    canvas.style.display = "none";
  }


  // =====================================
  // YAN BOŞLUKTA SOLAN ÇİÇEK BUKETİ
  // =====================================

  const bouquet = document.createElement("div");
  bouquet.id = "withering-bouquet";
  bouquet.setAttribute("aria-hidden", "true");
  bouquet.innerHTML = `
    <svg viewBox="0 0 200 320" xmlns="http://www.w3.org/2000/svg">
      <!-- Dökülen yapraklar -->
      <ellipse class="falling-petal p1" cx="72" cy="115" rx="8" ry="13" />
      <ellipse class="falling-petal p2" cx="105" cy="95" rx="7" ry="12" />
      <ellipse class="falling-petal p3" cx="132" cy="120" rx="8" ry="13" />
      <ellipse class="falling-petal p4" cx="88" cy="135" rx="6" ry="10" />

      <!-- Saplar -->
      <g class="stems">
        <path class="stem stem-left" d="M100 260 Q85 190 65 110" />
        <path class="stem stem-mid" d="M100 260 Q100 185 100 85" />
        <path class="stem stem-right" d="M100 260 Q118 190 138 112" />
      </g>

      <!-- Yeşil yapraklar -->
      <g class="leaves">
        <path class="leaf leaf-1" d="M84 195 Q55 178 46 198 Q66 212 84 195 Z" />
        <path class="leaf leaf-2" d="M116 198 Q146 180 154 202 Q134 214 116 198 Z" />
        <path class="leaf leaf-3" d="M96 225 Q68 214 64 234 Q82 242 96 225 Z" />
      </g>

      <!-- Buket kağıdı & kurdele -->
      <g class="wrap">
        <polygon points="100,295 58,218 142,218" fill="rgba(255,245,248,0.65)" stroke="rgba(139,0,71,0.28)" stroke-width="2" />
        <polygon points="100,295 72,226 128,226" fill="rgba(255,230,238,0.55)" />
        <rect x="82" y="246" width="36" height="9" rx="4" fill="#a8325a" />
        <path d="M95 255 Q80 272 86 280" fill="none" stroke="#a8325a" stroke-width="3" stroke-linecap="round"/>
        <path d="M105 255 Q120 272 114 280" fill="none" stroke="#a8325a" stroke-width="3" stroke-linecap="round"/>
      </g>

      <!-- Çiçek başları (solarak bükülen) -->
      <g class="flower flower-left">
        <g transform="translate(65, 110)">
          <circle class="petal" cx="0" cy="-16" r="13" />
          <circle class="petal" cx="15" cy="-5" r="13" />
          <circle class="petal" cx="9" cy="13" r="13" />
          <circle class="petal" cx="-9" cy="13" r="13" />
          <circle class="petal" cx="-15" cy="-5" r="13" />
          <circle class="flower-center" cx="0" cy="0" r="8" />
        </g>
      </g>

      <g class="flower flower-mid">
        <g transform="translate(100, 82)">
          <circle class="petal" cx="0" cy="-18" r="15" />
          <circle class="petal" cx="17" cy="-5" r="15" />
          <circle class="petal" cx="11" cy="14" r="15" />
          <circle class="petal" cx="-11" cy="14" r="15" />
          <circle class="petal" cx="-17" cy="-5" r="15" />
          <circle class="flower-center" cx="0" cy="0" r="9" />
        </g>
      </g>

      <g class="flower flower-right">
        <g transform="translate(138, 112)">
          <circle class="petal" cx="0" cy="-16" r="13" />
          <circle class="petal" cx="15" cy="-5" r="13" />
          <circle class="petal" cx="9" cy="13" r="13" />
          <circle class="petal" cx="-9" cy="13" r="13" />
          <circle class="petal" cx="-15" cy="-5" r="13" />
          <circle class="flower-center" cx="0" cy="0" r="8" />
        </g>
      </g>
    </svg>
  `;
  document.body.appendChild(bouquet);


  // =====================================
  // MÜZİK ÇALAR
  // =====================================

  const music = document.getElementById("bgMusic");
  const toggleBtn = document.getElementById("musicToggle");
  const prevBtn = document.getElementById("prevTrack");
  const nextBtn = document.getElementById("nextTrack");
  const musicName = document.getElementById("music-name");

  if (music && toggleBtn && prevBtn && nextBtn && musicName) {

    const tracks = [
      { src: "Duman.mp3", name: "Duman - Senden Daha Güzel" },
      { src: "Lucky.mp3", name: "Lucky" },
      { src: "Lady.mp3", name: "Lady Gaga - Die With a Smile" },
      { src: "Toprak.mp3", name: "Can Ozan - Toprak Yağmura" },
      { src: "Can.mp3", name: "Can Ozan - Öyle Kolay Aşık Olmam" }
    ];

    let currentTrack = 0;

    function updateMusicButton() {
      toggleBtn.textContent = music.paused ? "🔇" : "🔊";
    }

    function playMusic() {
      music.play()
        .then(updateMusicButton)
        .catch(() => updateMusicButton());
    }

    function loadTrack(index, autoPlay = true) {
      currentTrack = (index + tracks.length) % tracks.length;
      music.src = tracks[currentTrack].src;
      musicName.textContent = "🎶 " + tracks[currentTrack].name;
      music.load();

      if (autoPlay) {
        playMusic();
      } else {
        updateMusicButton();
      }
    }

    toggleBtn.addEventListener("click", () => {
      if (music.paused) {
        playMusic();
      } else {
        music.pause();
        updateMusicButton();
      }
    });

    prevBtn.addEventListener("click", () => loadTrack(currentTrack - 1));
    nextBtn.addEventListener("click", () => loadTrack(currentTrack + 1));

    music.addEventListener("play", updateMusicButton);
    music.addEventListener("pause", updateMusicButton);

    loadTrack(0, false);
  }

});
