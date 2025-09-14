// スクロール時のフェードイン
document.addEventListener("scroll", () => {
  const elements = document.querySelectorAll(".feature-card, .review-card");
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("visible");
    }
  });
});

// CSSでアニメーション用クラスを制御
const style = document.createElement("style");
style.innerHTML = `
  .feature-card, .review-card { opacity: 0; transform: translateY(30px); transition: all 0.6s ease; }
  .feature-card.visible, .review-card.visible { opacity: 1; transform: translateY(0); }
`;
document.head.appendChild(style);
