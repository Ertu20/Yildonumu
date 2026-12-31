
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // SABİT İLİŞKİ SAYACI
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

  // Sayaç alanını oluştur
  const sayacContainer = document.createElement("section");

  sayacContainer.id = "together-duration";
  sayacContainer.innerHTML = `
    <h2>Birlikte Geçirdiğimiz Zaman</h2>

    <div id="duration">
      ${toplamGun} Gün
    </div>

    <p>20 Haziran 2022 - 7 Mayıs 2026</p>

    <span>3 yıl 10 ay 17 gün</span>
  `;

  // Sayacı galerinin önüne yerleştir
  const gallerySection = document.getElementById("gallery");

  if (gallerySection) {
    gallerySection.parentNode.insertBefore(
      sayacContainer,
      gallerySection
    );
  }

  // Sayaç SABİTTİR. setInterval kullanılmaz.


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
  // KALP PARÇACIK ANİMASYONU
  // =====================================

  const canvas = document.getElementById("background-canvas");

  if (canvas) {
    const ctx = canvas.getContext("2d");

    if (ctx) {
      let width;
      let height;

      function resize() {
        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = width;
        canvas.height = height;
      }

      resize();

      window.addEventListener("resize", resize);

      function drawHeart(ctx, x, y, size, alpha) {
        ctx.save();

        ctx.translate(x, y);
        ctx.scale(size, size);

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(0, -3, -3, -3, -3, 0);
        ctx.bezierCurveTo(-3, 3, 0, 5, 0, 7);
        ctx.bezierCurveTo(0, 5, 3, 3, 3, 0);
        ctx.bezierCurveTo(3, -3, 0, -3, 0, 0);

        ctx.closePath();

        ctx.fillStyle = `rgba(255, 51, 102, ${alpha})`;
        ctx.shadowColor = `rgba(255, 51, 102, ${alpha})`;
        ctx.shadowBlur = 6;

        ctx.fill();
        ctx.restore();
      }

      class HeartParticle {
        constructor() {
          this.reset();
        }

        reset() {
          this.x = Math.random() * width;
          this.y = -10 - Math.random() * 100;

          this.size = 0.8 + Math.random() * 0.8;
          this.speedY = 0.5 + Math.random();
          this.speedX = (Math.random() - 0.5) * 0.6;

          this.alpha = 0.2 + Math.random() * 0.5;
          this.alphaChange = 0.002 + Math.random() * 0.003;

          this.alphaIncreasing = Math.random() > 0.5;
        }

        update() {
          this.y += this.speedY;
          this.x += this.speedX;

          if (this.x < 0) this.x = width;
          if (this.x > width) this.x = 0;

          if (this.alphaIncreasing) {
            this.alpha += this.alphaChange;

            if (this.alpha >= 0.7) {
              this.alphaIncreasing = false;
            }
          } else {
            this.alpha -= this.alphaChange;

            if (this.alpha <= 0.2) {
              this.alphaIncreasing = true;
            }
          }

          if (this.y > height + 20) {
            this.reset();
          }
        }

        draw() {
          drawHeart(
            ctx,
            this.x,
            this.y,
            this.size,
            this.alpha
          );
        }
      }

      const hearts = [];

      for (let i = 0; i < 70; i++) {
        hearts.push(new HeartParticle());
      }

      function animateHearts() {
        ctx.clearRect(0, 0, width, height);

        hearts.forEach(heart => {
          heart.update();
          heart.draw();
        });

        requestAnimationFrame(animateHearts);
      }

      animateHearts();
    }
  }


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
      {
        src: "Duman.mp3",
        name: "Duman - Senden Daha Güzel"
      },
      {
        src: "Lucky.mp3",
        name: "Lucky"
      },
      {
        src: "Lady.mp3",
        name: "Lady Gaga - Die With a Smile"
      },
      {
        src: "Toprak.mp3",
        name: "Can Ozan - Toprak Yağmura"
      },
      {
        src: "Can.mp3",
        name: "Can Ozan - Öyle Kolay Aşık Olmam"
      }
    ];

    let currentTrack = 0;

    function updateMusicButton() {
      toggleBtn.textContent = music.paused ? "🔇" : "🔊";
    }

    function playMusic() {
      music.play()
        .then(updateMusicButton)
        .catch(() => {
          updateMusicButton();
        });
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

    // Müziği aç / kapat
    toggleBtn.addEventListener("click", () => {
      if (music.paused) {
        playMusic();
      } else {
        music.pause();
        updateMusicButton();
      }
    });

    // Önceki şarkı
    prevBtn.addEventListener("click", () => {
      loadTrack(currentTrack - 1);
    });

    // Sonraki şarkı
    nextBtn.addEventListener("click", () => {
      loadTrack(currentTrack + 1);
    });

    music.addEventListener("play", updateMusicButton);
    music.addEventListener("pause", updateMusicButton);

    // İlk şarkıyı hazırla, otomatik oynatma yapma
    loadTrack(0, false);
  }

});
