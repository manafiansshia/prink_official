// ================================================
// オープニングアニメーション
// ================================================
(function () {
  // セッションストレージでアニメーション表示済みかチェック
  const hasSeenOpening = sessionStorage.getItem("prink-opening-seen");

  // 2回目以降の訪問ならスキップ（同じセッション内）
  if (hasSeenOpening === "true") {
    const opening = document.querySelector(".opening");
    if (opening) {
      opening.classList.add("hidden");
      document.body.classList.add("loaded");
      document.body.classList.remove("loading");
    }
    return;
  }

  document.body.classList.add("loading");

  const opening = document.querySelector(".opening");
  const logo = document.querySelector(".opening_logo");
  const text = document.querySelector(".opening_text");
  const skipBtn = document.querySelector(".opening_skip");

  if (!opening || !logo) return;

  // キラキラエフェクトを生成
  function createSparkles() {
    const sparkleCount = 40;
    const content = document.querySelector(".opening_content");

    for (let i = 0; i < sparkleCount; i++) {
      const sparkle = document.createElement("div");
      sparkle.className = "opening_sparkle";

      // ランダムな位置
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      sparkle.style.left = `${x}%`;
      sparkle.style.top = `${y}%`;

      content.appendChild(sparkle);

      // キラキラアニメーション
      gsap.to(sparkle, {
        opacity: 1,
        scale: 2,
        duration: 0.5,
        delay: 1.5 + i * 0.1,
        ease: "power2.out",
        onComplete: () => {
          gsap.to(sparkle, {
            opacity: 0,
            scale: 0,
            duration: 0.5,
            ease: "power2.in",
          });
        },
      });
    }
  }

  // アニメーション完了後の処理
  function completeOpening() {
    // フェードアウト
    gsap.to(opening, {
      opacity: 0,
      duration: 1,
      ease: "power2.inOut",
      onComplete: () => {
        opening.classList.add("hidden");
        document.body.classList.add("loaded");
        document.body.classList.remove("loading");

        // セッションストレージに保存（同じセッション内では2回目以降スキップ）
        sessionStorage.setItem("prink-opening-seen", "true");
      },
    });
  }

  // スキップボタンの処理
  if (skipBtn) {
    skipBtn.addEventListener("click", completeOpening);
  }

  // アニメーションタイムライン
  const timeline = gsap.timeline({
    onComplete: completeOpening,
  });

  // ロゴのアニメーション
  timeline
    // ロゴをフェードイン＋拡大
    .to(logo, {
      opacity: 1,
      scale: 1.2,
      duration: 1.5,
      ease: "power2.out",
    })
    // ロゴを少し縮小（バウンス効果）
    .to(logo, {
      scale: 1,
      duration: 0.5,
      ease: "elastic.out(1, 0.5)",
    })
    // ロゴを少し回転＋光る
    .to(logo, {
      rotation: 5,
      filter: "drop-shadow(0 0 50px rgba(255, 255, 255, 1))",
      duration: 0.3,
      ease: "power2.inOut",
    })
    .to(logo, {
      rotation: 0,
      filter: "drop-shadow(0 0 30px rgba(255, 255, 255, 0.8))",
      duration: 0.3,
      ease: "power2.inOut",
    })
    // テキストをフェードイン
    .to(
      text,
      {
        opacity: 0.8,
        duration: 0.5,
        ease: "power2.out",
      },
      "-=0.5",
    )
    // スキップボタンをフェードイン
    .to(
      skipBtn,
      {
        opacity: 0.7,
        duration: 0.5,
        ease: "power2.out",
      },
      "-=0.3",
    )
    // ロゴを少し待つ
    .to({}, { duration: 1.5 })
    // ロゴをフェードアウト
    .to([logo, text], {
      opacity: 0,
      scale: 1.3,
      duration: 1,
      ease: "power2.inOut",
    });

  // キラキラエフェクト生成
  createSparkles();
})();

// ================================================
// SPナビゲーション（ハンバーガーメニュー）
// ================================================
(function () {
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const spNav = document.getElementById("spNav");
  const spNavClose = document.getElementById("spNavClose");

  hamburgerBtn.addEventListener("click", function () {
    spNav.classList.add("top_nav--open");
    hamburgerBtn.classList.add("is-open");
  });

  spNavClose.addEventListener("click", function () {
    spNav.classList.remove("top_nav--open");
    hamburgerBtn.classList.remove("is-open");
  });

  const spLinks = document.querySelectorAll(".top_nav_link");
  spLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      spNav.classList.remove("top_nav--open");
      hamburgerBtn.classList.remove("is-open");
    });
  });
})();

// ================================================
// メンバーモーダル
// ================================================
(function () {
  const btnMai = document.getElementById("btnMai");
  const btnAyae = document.getElementById("btnAyae");
  const modalMai = document.getElementById("modalMai");
  const modalAyae = document.getElementById("modalAyae");
  const closeMai = document.getElementById("closeMai");
  const closeAyae = document.getElementById("closeAyae");

  btnMai.addEventListener("click", function () {
    modalMai.classList.add("modal--open");
  });

  closeMai.addEventListener("click", function () {
    modalMai.classList.remove("modal--open");
  });

  modalMai
    .querySelector(".modal_overlay")
    .addEventListener("click", function () {
      modalMai.classList.remove("modal--open");
    });

  btnAyae.addEventListener("click", function () {
    modalAyae.classList.add("modal--open");
  });

  closeAyae.addEventListener("click", function () {
    modalAyae.classList.remove("modal--open");
  });

  modalAyae
    .querySelector(".modal_overlay")
    .addEventListener("click", function () {
      modalAyae.classList.remove("modal--open");
    });
})();

// ================================================
// GSAP KVスライドショー
// ================================================
(function () {
  const images = document.querySelectorAll(".top_kv-img");
  let currentIndex = 0;

  // スライドショー関数
  function slideShow() {
    const nextIndex = (currentIndex + 1) % images.length;

    // 現在の画像をゆっくりフェードアウト
    gsap.to(images[currentIndex], {
      duration: 1.5,
      opacity: 0,
      ease: "power2.inOut",
    });

    // 次の画像をゆっくりフェードイン
    gsap.to(images[nextIndex], {
      duration: 1.5,
      opacity: 1,
      ease: "power2.inOut",
    });

    currentIndex = nextIndex;
  }

  // 6秒ごとにゆっくり切り替え（繰り返し）
  setInterval(slideShow, 3000);
})();

// ================================================
// カレンダー
// ================================================
document.addEventListener("DOMContentLoaded", function () {
  var calendarEl = document.getElementById("calendar");

  if (!calendarEl) return;

  var calendar = new FullCalendar.Calendar(calendarEl, {
    locale: "ja",
    initialView: "dayGridMonth",
    initialDate: "2025-02-01",
    headerToolbar: {
      left: "prev,next today",
      center: "title",
      right: "dayGridMonth",
    },
    events: [
      {
        title: "prink Valentine Live",
        start: "2025-02-14",
        backgroundColor: "#e91e7a",
        borderColor: "#e91e7a",
      },
      {
        title: "練習",
        start: "2025-02-10",
        backgroundColor: "#7b3fa0",
        borderColor: "#7b3fa0",
      },
    ],
    eventTextColor: "#fff",
  });

  calendar.render();
});

document.addEventListener("DOMContentLoaded", function () {
  var calendarEl = document.getElementById("calendar");

  var calendar = new FullCalendar.Calendar(calendarEl, {
    locale: "ja",
    initialView: "dayGridMonth",
    events: "./events.json",
  });

  calendar.render();
});
