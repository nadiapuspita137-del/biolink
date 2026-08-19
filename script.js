const products = [
  { name: 'Essential Overshirt', meta: 'Black · Oversized', price: 'Rp189.000', category: 'new', badge: 'NEW', art: 'OVERSHIRT' },
  { name: 'Relaxed Cargo', meta: 'Stone · Baggy Fit', price: 'Rp229.000', category: 'best', badge: 'BEST', art: 'CARGO' },
  { name: 'Heavyweight Tee', meta: 'Washed Grey · 240gsm', price: 'Rp129.000', category: 'best', badge: 'BEST', art: 'HEAVY TEE' },
  { name: 'Daily Cap', meta: 'Black · Adjustable', price: 'Rp79.000', category: 'sale', badge: 'SALE', art: 'CAP' }
];

const grid = document.getElementById('productGrid');
const count = document.getElementById('count');

function renderProducts(category = 'all') {
  const filtered = category === 'all' ? products : products.filter(p => p.category === category);
  count.textContent = `${filtered.length} item${filtered.length !== 1 ? 's' : ''}`;
  grid.innerHTML = filtered.map(product => `
    <article class="product">
      <div class="product-image">
        <span class="badge">${product.badge}</span>
        <span class="product-art">${product.art}</span>
      </div>
      <div class="product-info">
        <div class="product-name">${product.name}</div>
        <div class="product-meta">${product.meta}</div>
        <div class="price-row">
          <span class="price">${product.price}</span>
          <button class="buy" aria-label="Beli ${product.name}" onclick="buyProduct('${product.name}')">+</button>
        </div>
      </div>
    </article>
  `).join('');
}

function buyProduct(name) {
  const message = encodeURIComponent(`Halo, saya mau pesan ${name}.`);
  window.open(`https://wa.me/6280000000000?text=${message}`, '_blank');
}

document.querySelectorAll('.category').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector('.category.active').classList.remove('active');
    button.classList.add('active');
    renderProducts(button.dataset.category);
  });
});

document.getElementById('shareBtn').addEventListener('click', async () => {
  try {
    await navigator.share({ title: 'YOUR STORE', text: 'Lihat katalog YOUR STORE', url: location.href });
  } catch {
    await navigator.clipboard?.writeText(location.href);
    const btn = document.getElementById('shareBtn');
    btn.textContent = '✓';
    setTimeout(() => btn.textContent = '↗', 1200);
  }
});

renderProducts();
