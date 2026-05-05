/* =========================================================
   FoodWave – app.js
   Shopping cart with:
     - 7%  MwSt (VAT) for food items
     - 19% MwSt (VAT) for drinks
     - 0.99 € service fee
     - 15 € minimum order check
   ========================================================= */

'use strict';

/* ----------------------------------------------------------
   Data: food items
   vatRate: 0.07 = 7%, 0.19 = 19%
   ---------------------------------------------------------- */
const PRODUCTS = [
  // Burgers (7%)
  {
    id: 1,
    name: 'Classic Cheeseburger',
    desc: 'Juicy beef patty, cheddar, lettuce, tomato, pickles & secret sauce.',
    price: 9.90,
    category: 'burger',
    vatRate: 0.07,
    img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=75',
  },
  {
    id: 2,
    name: 'BBQ Bacon Burger',
    desc: 'Smoky BBQ sauce, crispy bacon, caramelised onions & aged cheddar.',
    price: 11.50,
    category: 'burger',
    vatRate: 0.07,
    img: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600&q=75',
  },
  {
    id: 3,
    name: 'Veggie Garden Burger',
    desc: 'Black-bean patty, avocado, roasted peppers & chipotle mayo.',
    price: 10.20,
    category: 'burger',
    vatRate: 0.07,
    img: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600&q=75',
  },

  // Pizza (7%)
  {
    id: 4,
    name: 'Margherita',
    desc: 'San Marzano tomatoes, buffalo mozzarella & fresh basil.',
    price: 10.50,
    category: 'pizza',
    vatRate: 0.07,
    img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=75',
  },
  {
    id: 5,
    name: 'Pepperoni Feast',
    desc: 'Double pepperoni, mushrooms & mozzarella on a crispy thin base.',
    price: 12.90,
    category: 'pizza',
    vatRate: 0.07,
    img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=75',
  },
  {
    id: 6,
    name: 'BBQ Chicken Pizza',
    desc: 'Grilled chicken, red onion, BBQ drizzle & smoked gouda.',
    price: 13.50,
    category: 'pizza',
    vatRate: 0.07,
    img: 'https://images.unsplash.com/photo-1548369937-47519962c11a?w=600&q=75',
  },

  // Sushi (7%)
  {
    id: 7,
    name: 'Salmon Nigiri (8 pcs)',
    desc: 'Premium Atlantic salmon on hand-pressed sushi rice.',
    price: 13.90,
    category: 'sushi',
    vatRate: 0.07,
    img: 'https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=600&q=75',
  },
  {
    id: 8,
    name: 'Rainbow Roll (10 pcs)',
    desc: 'California inside-out roll topped with assorted fish slices.',
    price: 15.90,
    category: 'sushi',
    vatRate: 0.07,
    img: 'https://images.unsplash.com/photo-1562802378-063ec186a863?w=600&q=75',
  },
  {
    id: 9,
    name: 'Spicy Tuna Roll (8 pcs)',
    desc: 'Spicy tuna, cucumber, sriracha aioli & crispy onions.',
    price: 14.50,
    category: 'sushi',
    vatRate: 0.07,
    img: 'https://images.unsplash.com/photo-1607301406259-dfb186e15de8?w=600&q=75',
  },

  // Salads (7%)
  {
    id: 10,
    name: 'Caesar Salad',
    desc: 'Romaine, parmesan shavings, croutons & house Caesar dressing.',
    price: 8.90,
    category: 'salad',
    vatRate: 0.07,
    img: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=600&q=75',
  },
  {
    id: 11,
    name: 'Greek Salad',
    desc: 'Tomatoes, cucumber, olives, feta & oregano-lemon dressing.',
    price: 9.50,
    category: 'salad',
    vatRate: 0.07,
    img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=75',
  },

  // Desserts (7%)
  {
    id: 12,
    name: 'Chocolate Lava Cake',
    desc: 'Warm dark chocolate fondant with a molten centre & vanilla ice cream.',
    price: 6.90,
    category: 'dessert',
    vatRate: 0.07,
    img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=75',
  },
  {
    id: 13,
    name: 'New York Cheesecake',
    desc: 'Classic baked cheesecake with strawberry coulis.',
    price: 5.90,
    category: 'dessert',
    vatRate: 0.07,
    img: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=75',
  },
  {
    id: 14,
    name: 'Tiramisu',
    desc: 'Espresso-soaked ladyfingers, mascarpone cream & cocoa dusting.',
    price: 6.50,
    category: 'dessert',
    vatRate: 0.07,
    img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=75',
  },

  // Drinks (19%)
  {
    id: 15,
    name: 'Craft Lemonade',
    desc: 'Fresh-squeezed lemon, mint, ginger & sparkling water.',
    price: 3.90,
    category: 'drink',
    vatRate: 0.19,
    img: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600&q=75',
  },
  {
    id: 16,
    name: 'Cola (500 ml)',
    desc: 'Ice-cold classic cola, perfectly chilled.',
    price: 2.90,
    category: 'drink',
    vatRate: 0.19,
    img: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&q=75',
  },
  {
    id: 17,
    name: 'Mango Smoothie',
    desc: 'Blend of ripe Alphonso mangoes, banana & coconut milk.',
    price: 4.50,
    category: 'drink',
    vatRate: 0.19,
    img: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=600&q=75',
  },
  {
    id: 18,
    name: 'Sparkling Water (750 ml)',
    desc: 'Premium natural sparkling mineral water.',
    price: 2.50,
    category: 'drink',
    vatRate: 0.19,
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=75',
  },
];

/* ----------------------------------------------------------
   Constants
   ---------------------------------------------------------- */
const SERVICE_FEE    = 0.99;
const MIN_ORDER      = 15.00;

/* ----------------------------------------------------------
   State
   ---------------------------------------------------------- */
/** @type {Map<number, {product: object, qty: number}>} */
const cart = new Map();

let currentCategory = 'all';
let searchQuery     = '';

/* ----------------------------------------------------------
   DOM references
   ---------------------------------------------------------- */
const productGrid     = document.getElementById('productGrid');
const noResults       = document.getElementById('noResults');
const sectionTitle    = document.getElementById('sectionTitle');
const searchInput     = document.getElementById('searchInput');
const categoryList    = document.getElementById('categoryList');
const cartToggle      = document.getElementById('cartToggle');
const cartClose       = document.getElementById('cartClose');
const cartOverlay     = document.getElementById('cartOverlay');
const cartSidebar     = document.getElementById('cartSidebar');
const cartBadge       = document.getElementById('cartBadge');
const cartEmpty       = document.getElementById('cartEmpty');
const cartItemsEl     = document.getElementById('cartItems');
const cartFooter      = document.getElementById('cartFooter');
const subtotalDisplay = document.getElementById('subtotalDisplay');
const mwst7Display    = document.getElementById('mwst7Display');
const mwst19Display   = document.getElementById('mwst19Display');
const totalDisplay    = document.getElementById('totalDisplay');
const checkoutBtn     = document.getElementById('checkoutBtn');
const minOrderWarning = document.getElementById('minOrderWarning');
const minOrderMissing = document.getElementById('minOrderMissing');

/* ----------------------------------------------------------
   Helpers
   ---------------------------------------------------------- */
const fmt = (n) => `${n.toFixed(2)}€`;

/* ----------------------------------------------------------
   Render product grid
   ---------------------------------------------------------- */
function renderProducts() {
  const query = searchQuery.trim().toLowerCase();
  const filtered = PRODUCTS.filter((p) => {
    const matchCat = currentCategory === 'all' || p.category === currentCategory;
    const matchQ   = !query
      || p.name.toLowerCase().includes(query)
      || p.desc.toLowerCase().includes(query)
      || p.category.toLowerCase().includes(query);
    return matchCat && matchQ;
  });

  // Section title
  const catLabel = currentCategory === 'all'
    ? 'All Items'
    : currentCategory.charAt(0).toUpperCase() + currentCategory.slice(1) + 's';
  sectionTitle.textContent = query
    ? `Results for "${query}"`
    : catLabel;

  productGrid.innerHTML = '';

  if (filtered.length === 0) {
    noResults.classList.remove('hidden');
    return;
  }

  noResults.classList.add('hidden');

  filtered.forEach((p) => {
    const isDrink = p.vatRate === 0.19;
    const card = document.createElement('article');
    card.className = 'product-card';
    card.innerHTML = `
      <div class="product-card__img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
        <span class="product-card__badge${isDrink ? ' product-card__badge--drink' : ''}">
          ${isDrink ? 'Drink • 19% MwSt' : 'Food • 7% MwSt'}
        </span>
      </div>
      <div class="product-card__body">
        <h3 class="product-card__name">${p.name}</h3>
        <p class="product-card__desc">${p.desc}</p>
      </div>
      <div class="product-card__footer">
        <span class="product-card__price">${fmt(p.price)}</span>
        <button class="add-to-cart-btn" data-id="${p.id}" aria-label="Add ${p.name} to cart">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Add
        </button>
      </div>`;
    productGrid.appendChild(card);
  });
}

/* ----------------------------------------------------------
   Cart calculations
   MwSt is INCLUDED in the price (Brutto → Netto extraction):
     MwSt amount = price × rate / (1 + rate)
   ---------------------------------------------------------- */
function calcCart() {
  let subtotal = 0;
  let mwst7    = 0;
  let mwst19   = 0;

  cart.forEach(({ product, qty }) => {
    const lineTotal = product.price * qty;
    subtotal += lineTotal;

    // Extract VAT from gross price
    const vatAmt = lineTotal * product.vatRate / (1 + product.vatRate);
    if (product.vatRate === 0.07) {
      mwst7 += vatAmt;
    } else {
      mwst19 += vatAmt;
    }
  });

  const total = subtotal > 0 ? subtotal + SERVICE_FEE : 0;

  return { subtotal, mwst7, mwst19, total };
}

/* ----------------------------------------------------------
   Render cart sidebar
   ---------------------------------------------------------- */
function renderCart() {
  const isEmpty = cart.size === 0;

  cartEmpty.classList.toggle('hidden', !isEmpty);
  cartItemsEl.classList.toggle('hidden', isEmpty);
  cartFooter.classList.toggle('hidden', isEmpty);

  if (isEmpty) return;

  // Render items
  cartItemsEl.innerHTML = '';
  cart.forEach(({ product, qty }, id) => {
    const li = document.createElement('li');
    li.className = 'cart-item';
    li.dataset.id = id;
    li.innerHTML = `
      <img class="cart-item__img" src="${product.img}" alt="${product.name}" />
      <div class="cart-item__info">
        <p class="cart-item__name">${product.name}</p>
        <p class="cart-item__price">${fmt(product.price)} × ${qty} = ${fmt(product.price * qty)}</p>
      </div>
      <div class="cart-item__qty">
        <button class="qty-btn" data-action="dec" data-id="${id}" aria-label="Decrease quantity">−</button>
        <span class="qty-value">${qty}</span>
        <button class="qty-btn" data-action="inc" data-id="${id}" aria-label="Increase quantity">+</button>
      </div>`;
    cartItemsEl.appendChild(li);
  });

  // Calculations
  const { subtotal, mwst7, mwst19, total } = calcCart();

  subtotalDisplay.textContent = fmt(subtotal);
  mwst7Display.textContent    = fmt(mwst7);
  mwst19Display.textContent   = fmt(mwst19);
  totalDisplay.textContent    = fmt(total);

  // Minimum order check
  if (subtotal < MIN_ORDER) {
    const missing = MIN_ORDER - subtotal;
    minOrderWarning.classList.remove('hidden');
    minOrderMissing.textContent = fmt(missing);
    checkoutBtn.disabled = true;
  } else {
    minOrderWarning.classList.add('hidden');
    checkoutBtn.disabled = false;
  }
}

/* ----------------------------------------------------------
   Badge update
   ---------------------------------------------------------- */
function updateBadge() {
  let count = 0;
  cart.forEach(({ qty }) => { count += qty; });
  cartBadge.textContent = count;

  if (count > 0) {
    cartBadge.classList.add('visible');
    cartBadge.classList.remove('pulse');
    // Trigger reflow to restart animation
    void cartBadge.offsetWidth;
    cartBadge.classList.add('pulse');
  } else {
    cartBadge.classList.remove('visible');
  }
}

/* ----------------------------------------------------------
   Cart open / close
   ---------------------------------------------------------- */
function openCart() {
  cartSidebar.classList.add('open');
  cartOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartSidebar.classList.remove('open');
  cartOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

/* ----------------------------------------------------------
   Event: Add to cart (delegated on product grid)
   ---------------------------------------------------------- */
productGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('.add-to-cart-btn');
  if (!btn) return;

  const id = Number(btn.dataset.id);
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return;

  if (cart.has(id)) {
    cart.get(id).qty += 1;
  } else {
    cart.set(id, { product, qty: 1 });
  }

  updateBadge();
  renderCart();
  openCart();
});

/* ----------------------------------------------------------
   Event: Cart quantity buttons (delegated on cart items list)
   ---------------------------------------------------------- */
cartItemsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.qty-btn');
  if (!btn) return;

  const id     = Number(btn.dataset.id);
  const action = btn.dataset.action;
  const entry  = cart.get(id);
  if (!entry) return;

  if (action === 'inc') {
    entry.qty += 1;
  } else if (action === 'dec') {
    if (entry.qty > 1) {
      entry.qty -= 1;
    } else {
      cart.delete(id);
    }
  }

  updateBadge();
  renderCart();
});

/* ----------------------------------------------------------
   Event: Cart toggle / close
   ---------------------------------------------------------- */
cartToggle.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

/* ----------------------------------------------------------
   Event: Keyboard – close cart with Escape
   ---------------------------------------------------------- */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeCart();
});

/* ----------------------------------------------------------
   Event: Category pills
   ---------------------------------------------------------- */
categoryList.addEventListener('click', (e) => {
  const pill = e.target.closest('.category-pill');
  if (!pill) return;

  document.querySelectorAll('.category-pill').forEach((p) => p.classList.remove('active'));
  pill.classList.add('active');

  currentCategory = pill.dataset.category;
  renderProducts();
});

/* ----------------------------------------------------------
   Event: Search input
   ---------------------------------------------------------- */
searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

/* ----------------------------------------------------------
   Event: Checkout button
   ---------------------------------------------------------- */
checkoutBtn.addEventListener('click', () => {
  const { total } = calcCart();
  alert(`🎉 Thank you for your order!\n\nTotal paid: ${fmt(total)}\n\nYour food is on its way!`);
  cart.clear();
  updateBadge();
  renderCart();
  closeCart();
});

/* ----------------------------------------------------------
   Init
   ---------------------------------------------------------- */
renderProducts();
renderCart();
