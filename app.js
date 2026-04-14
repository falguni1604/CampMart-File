const dummyProducts = [
  {
    id: 1,
    title: "Engineering Mathematics Textbook (8th Ed)",
    category: "Books",
    price: 25.00,
    type: "buy", // buy or rent
    condition: "Good",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=600",
    seller: "alex_99",
    rating: 4.8,
    isTrending: true
  },
  {
    id: 2,
    title: "Canon EOS M50 Mirrorless Camera",
    category: "Electronics",
    price: 15.00,
    priceUnit: "/day",
    type: "rent",
    condition: "Like New",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=600",
    seller: "photo_club",
    rating: 5.0,
    isTrending: true
  },
  {
    id: 3,
    title: "Minimalist Desk Lamp",
    category: "Dorm",
    price: 12.50,
    type: "buy",
    condition: "Used",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=600",
    seller: "sarah_j",
    rating: 4.2
  },
  {
    id: 4,
    title: "Razer Gaming Keyboard",
    category: "Electronics",
    price: 45.00,
    type: "buy",
    condition: "Like New",
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=600",
    seller: "gamer_dude",
    rating: 4.6
  },
  {
    id: 5,
    title: "Vintage Mountain Bike",
    category: "Transportation",
    price: 20.00,
    priceUnit: "/week",
    type: "rent",
    condition: "Good",
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=600",
    seller: "campus_bikes",
    rating: 4.9,
    isTrending: true
  },
  {
    id: 6,
    title: "Noise Cancelling Headphones",
    category: "Electronics",
    price: 80.00,
    type: "buy",
    condition: "Used",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600",
    seller: "music_lover",
    rating: 4.5
  },
  {
    id: 7,
    title: "Mini Fridge for Dorm",
    category: "Dorm",
    price: 60.00,
    type: "buy",
    condition: "Good",
    image: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&q=80&w=600",
    seller: "graduating_senior",
    rating: 4.1
  },
  {
    id: 8,
    title: "Graphing Calculator TI-84 Plus",
    category: "Electronics",
    price: 5.00,
    priceUnit: "/week",
    type: "rent",
    condition: "Good",
    image: "https://images.unsplash.com/photo-1580584126903-c17d41830450?auto=format&fit=crop&q=80&w=600",
    seller: "math_genius",
    rating: 4.7
  }
];

function generateStars(rating) {
  let starsHtml = '';
  const fullStars = Math.floor(rating);
  for(let i=0; i<5; i++) {
    if(i < fullStars) {
      starsHtml += '<i class="fa-solid fa-star"></i>';
    } else {
      starsHtml += '<i class="fa-regular fa-star"></i>';
    }
  }
  return `${starsHtml} <span style="color: var(--text-muted); margin-left: 4px;">(${rating})</span>`;
}

function createProductCard(product) {
  const badgeClass = product.type === 'rent' ? 'badge-rent' : 'badge-sell';
  const typeText = product.type === 'rent' ? 'For Rent' : 'For Sale';
  const priceDisplay = `$${product.price.toFixed(2)}${product.priceUnit || ''}`;
  const trendingBadge = product.isTrending ? `<span class="badge badge-trending">Trending</span>` : '';

  return `
    <div class="product-card" data-id="${product.id}">
      <div class="product-img-wrapper">
        <img src="${product.image}" alt="${product.title}">
        <div class="product-badges">
          <span class="badge ${badgeClass}">${typeText}</span>
          ${trendingBadge}
        </div>
        <button class="wishlist-btn" onclick="toggleWishlist(event, this)">
          <i class="fa-solid fa-heart"></i>
        </button>
      </div>
      <div class="product-content">
        <div class="product-category">${product.category} &bull; ${product.condition}</div>
        <a href="product.html?id=${product.id}"><h3 class="product-title">${product.title}</h3></a>
        <div class="product-rating">
          ${generateStars(product.rating)}
        </div>
        <div class="product-footer">
          <div class="product-price">${priceDisplay}</div>
          <a href="product.html?id=${product.id}" class="btn btn-primary" style="padding: 0.5rem 1rem; font-size: 0.85rem;">View</a>
        </div>
      </div>
    </div>
  `;
}

function renderProducts(products, containerSelector) {
  const container = document.querySelector(containerSelector);
  if (!container) return;
  
  container.innerHTML = products.map(p => createProductCard(p)).join('');
}

function toggleWishlist(e, btn) {
  e.preventDefault();
  btn.classList.toggle('active');
  // Simple animation effect
  btn.style.transform = 'scale(1.2)';
  setTimeout(() => {
    btn.style.transform = btn.classList.contains('active') ? 'scale(1.1)' : 'scale(1)';
  }, 200);
}

document.addEventListener('DOMContentLoaded', () => {
  // Render trending on home if grid exists
  const trendingGrid = document.querySelector('#trending-products-grid');
  if (trendingGrid) {
    const trending = dummyProducts.filter(p => p.isTrending);
    renderProducts(trending, '#trending-products-grid');
  }

  // Render all products if catalog grid exists
  const catalogGrid = document.querySelector('#all-products-grid');
  if (catalogGrid) {
    renderProducts(dummyProducts, '#all-products-grid');
  }

  // Tabs logic (if any)
  const tabBtns = document.querySelectorAll('.tab-btn');
  if (tabBtns.length > 0) {
    tabBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        tabBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        
        const filter = e.target.dataset.filter;
        let filtered = dummyProducts;
        if (filter !== 'all') {
          filtered = dummyProducts.filter(p => p.type === filter);
        }
        renderProducts(filtered, '#all-products-grid');
      });
    });
  }
});
