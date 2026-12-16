// Add future catalogue entries in products.json. No HTML changes are needed.
fetch('products.json')
  .then(response => response.ok ? response.json() : [])
  .then(products => {
    const container = document.getElementById('product-list');
    if (!Array.isArray(products) || products.length === 0) return;
    container.innerHTML = products.map(product => `
      <article class="product-card">
        ${product.image ? `<img src="${product.image}" alt="${product.title || 'Printed object'}">` : ''}
        <h3>${product.title || ''}</h3>
        <p>${product.description || ''}</p>
      </article>
    `).join('');
  })
  .catch(() => {});
