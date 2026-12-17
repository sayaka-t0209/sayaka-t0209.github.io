// 例）ベジータとの1日 アコーディオン開閉（SP/PC両方）
document.querySelectorAll('.accordion').forEach((accordion) => {
  const btn = accordion.querySelector('.accordion-btn');
  if (!btn) return;
  const label = btn.querySelector('p');
  btn.addEventListener('click', () => {
    const closed = accordion.classList.toggle('closed');
    btn.setAttribute('aria-expanded', String(!closed));
    if (label) label.textContent = closed ? 'ひらく' : 'とじる';
  });
});
// TOPボタン: スクロール領域を一番上へ
document.querySelectorAll('.top-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const scroller = btn.closest('.main') || btn.closest('.page-sp');
    if (scroller) scroller.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
// タイトルグラデーションのレイヤーを順番にフェード
document.querySelectorAll('.page, .page-sp').forEach((root) => {
  root.querySelectorAll('.title-layer').forEach((el, i) => {
    el.style.animationDelay = `${i * 2}s`;
  });
});
