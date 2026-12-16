// Home image sequence
(() => {
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  if (slides.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let current = 0;
  window.setInterval(() => {
    slides[current].classList.remove('is-active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('is-active');
  }, 5200);
})();

// Optional Editions catalogue. The section remains in place while its future role is decided.
fetch('products.json')
  .then(response => response.ok ? response.json() : [])
  .then(products => {
    const container = document.getElementById('product-list');
    if (!container || !Array.isArray(products) || products.length === 0) return;
    container.innerHTML = products.map(product => `
      <article class="product-card">
        ${product.image ? `<img src="${product.image}" alt="${product.title || 'Printed object'}">` : ''}
        <h3>${product.title || ''}</h3>
        <p>${product.description || ''}</p>
      </article>
    `).join('');
  })
  .catch(() => {});
