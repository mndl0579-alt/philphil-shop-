// ===== 상품 카드 렌더 =====
function renderProductCard(p) {
  const imgHtml = p.img
    ? `<img src="${p.img}" alt="${p.name}" loading="lazy" />`
    : `<div class="product-placeholder">${p.symbol}</div>`;
  return `
    <a href="product.html?id=${p.id}" class="product-card">
      <div class="product-img-wrap">
        ${imgHtml}
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
      </div>
      <div class="product-info">
        <p class="product-brand">${p.brand}</p>
        <p class="product-name">${p.name}</p>
        <p class="product-name-sub">${p.sub}</p>
        <div class="product-price-wrap">
          <span class="product-price">₩${p.price}</span>
          <span class="product-original">₩${p.original}</span>
        </div>
      </div>
    </a>
  `;
}

// ===== 신상품 그리드 =====
const newGrid = document.getElementById('newGrid');
if (newGrid) {
  const newProducts = PRODUCTS.filter(p => p.badge === 'NEW' || p.id <= 8).slice(0, 8);
  newGrid.innerHTML = newProducts.map(renderProductCard).join('');
}

// ===== 베스트셀러 그리드 =====
const bestGrid = document.getElementById('bestGrid');
if (bestGrid) {
  const bestProducts = PRODUCTS.filter(p => p.badge === 'BEST' || p.id > 8);
  bestGrid.innerHTML = bestProducts.map(renderProductCard).join('');
}

// ===== 햄버거 메뉴 =====
const hamburger = document.getElementById('hamburger');
const gnbMobile = document.getElementById('gnbMobile');
if (hamburger && gnbMobile) {
  hamburger.addEventListener('click', () => {
    gnbMobile.classList.toggle('open');
  });
}

// ===== 장바구니 카운트 (localStorage) =====
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('pp_cart') || '[]');
  const count = cart.reduce((s, i) => s + (i.qty || 1), 0);
  const el = document.querySelector('.cart-count');
  if (el) el.textContent = count;
}
updateCartCount();
