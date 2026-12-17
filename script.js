/* =========================
   HERO スライドショー
========================= */

const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".hero-dot");

let currentSlide = 0;
let slideTimer;

// 写真の切り替え
function showSlide(index) {
  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");

  currentSlide = index;

  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}

// 次の写真へ
function nextSlide() {
  const next = (currentSlide + 1) % slides.length;
  showSlide(next);
}

// 自動切り替え
if (slides.length > 0 && slides.length === dots.length) {
  slideTimer = setInterval(nextSlide, 5000);

  // ドットをクリックしたとき
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showSlide(index);

      clearInterval(slideTimer);
      slideTimer = setInterval(nextSlide, 5000);
    });
  });
}

/* =========================
   SCROLL ANIMATION
========================= */

const fadeElements = document.querySelectorAll(
  ".concept-images, .concept-content, " +
    ".section-heading, .room-card, " +
    ".feature-image, .feature-content, " +
    ".stay-card, .news-heading, .news-list, " +
    ".instagram-heading, .instagram-list, " +
    ".access-content, " +
    ".reservation-content, " +
    ".room-intro-heading, .room-anchor, " +
    ".room-detail-image, .room-detail-content, " +
    ".room-gallery"
);

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.1,
  }
);

fadeElements.forEach((element) => {
  element.classList.add("fade-in");
  fadeObserver.observe(element);
});
/* =========================
   HAMBURGER MENU
========================= */

const hamburger = document.querySelector(".hamburger");
const globalNav = document.querySelector(".global-nav");
const siteHeader = document.querySelector(".site-header");

if (hamburger && globalNav && siteHeader) {
  function setMenu(open) {
    hamburger.classList.toggle("active", open);
    globalNav.classList.toggle("active", open);
    siteHeader.classList.toggle("menu-open", open);

    hamburger.setAttribute("aria-expanded", open);
    hamburger.setAttribute(
      "aria-label",
      open ? "メニューを閉じる" : "メニューを開く"
    );
  }

  hamburger.addEventListener("click", () => {
    const open = !hamburger.classList.contains("active");
    setMenu(open);
  });

  // リンクを押したらメニューを閉じる
  globalNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      setMenu(false);
    });
  });

  // Escキーでも閉じる
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && hamburger.classList.contains("active")) {
      setMenu(false);
      hamburger.focus();
    }
  });

  // PC表示に戻したら閉じる
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      setMenu(false);
    }
  });
}
