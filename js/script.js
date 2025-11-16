/* ============================
   script.js  — single source for all pages
   - Renders products on products.html
   - Manages cart (cart.html + header badge)
   - Theme switching (index/products/cart)
   ============================ */

/* --------- Product Data (50 items) ----------
   Images use path like: images/clothes1.jpg
   Replace image filenames if necessary.
---------------------------------------------- */

const products = [
  /* 12 clothes */
  {id:1,name:"Casual T-Shirt",category:"clothes",price:499,rating:4.3,image:"images/clothes1.png"},
  {id:2,name:"Denim Jeans",category:"clothes",price:899,rating:4.5,image:"images/clothes2.png"},
  {id:3,name:"Hoodie",category:"clothes",price:1299,rating:4.7,image:"images/clothes3.png"},
  {id:4,name:"Formal Shirt",category:"clothes",price:699,rating:4.0,image:"images/clothes4.png"},
  {id:5,name:"Cotton Shorts",category:"clothes",price:399,rating:4.1,image:"images/clothes5.png"},
  {id:6,name:"Winter Jacket",category:"clothes",price:999,rating:4.6,image:"images/clothes6.png"},
  {id:7,name:"Socks Pack",category:"clothes",price:299,rating:4.2,image:"images/clothes7.png"},
  {id:8,name:"Track Pants",category:"clothes",price:599,rating:4.4,image:"images/clothes8.png"},
  {id:9,name:"Cap / Hat",category:"clothes",price:349,rating:4.1,image:"images/clothes9.png"},
  {id:10,name:"Kurti",category:"clothes",price:799,rating:4.5,image:"images/clothes10.png"},
  {id:11,name:"Men's Blazer",category:"clothes",price:1099,rating:4.7,image:"images/clothes11.png"},
  {id:12,name:"Casual Top",category:"clothes",price:499,rating:4.3,image:"images/clothes12.png"},

  /* 12 electronics */
  {id:13,name:"Smartphone",category:"electronics",price:14999,rating:4.8,image:"images/electronics1.png"},
  {id:14,name:"Bluetooth Earbuds",category:"electronics",price:899,rating:4.4,image:"images/electronics2.png"},
  {id:15,name:"Smartwatch",category:"electronics",price:4999,rating:4.6,image:"images/electronics3.png"},
  {id:16,name:"Wireless Headphones",category:"electronics",price:1599,rating:4.3,image:"images/electronics4.png"},
  {id:17,name:"Laptop",category:"electronics",price:24999,rating:4.7,image:"images/electronics5.png"},
  {id:18,name:"Power Bank",category:"electronics",price:1299,rating:4.2,image:"images/electronics6.png"},
  {id:19,name:"USB Speaker",category:"electronics",price:799,rating:4.3,image:"images/electronics7.png"},
  {id:20,name:"Gaming Keyboard",category:"electronics",price:2999,rating:4.5,image:"images/electronics8.png"},
  {id:21,name:"Wireless Mouse",category:"electronics",price:1299,rating:4.1,image:"images/electronics9.png"},
  {id:22,name:"USB Cable Pack",category:"electronics",price:499,rating:4.0,image:"images/electronics10.png"},
  {id:23,name:"Tablet",category:"electronics",price:5999,rating:4.7,image:"images/electronics11.png"},
  {id:24,name:"Wi-Fi Router",category:"electronics",price:3499,rating:4.6,image:"images/electronics12.png"},

  /* 13 home appliances */
  {id:25,name:"Microwave Oven",category:"home",price:12999,rating:4.6,image:"images/home1.png"},
  {id:26,name:"Vacuum Cleaner",category:"home",price:5999,rating:4.5,image:"images/home2.png"},
  {id:27,name:"Electric Kettle",category:"home",price:1499,rating:4.2,image:"images/home3.png"},
  {id:28,name:"Toaster",category:"home",price:899,rating:4.0,image:"images/home4.png"},
  {id:29,name:"Water Purifier",category:"home",price:2999,rating:4.4,image:"images/home5.png"},
  {id:30,name:"Portable Fan",category:"home",price:799,rating:4.3,image:"images/home6.png"},
  {id:31,name:"Storage Box",category:"home",price:399,rating:4.1,image:"images/home7.png"},
  {id:32,name:"Hand Blender",category:"home",price:1299,rating:4.4,image:"images/home8.png"},
  {id:33,name:"Induction Stove",category:"home",price:3299,rating:4.6,image:"images/home9.png"},
  {id:34,name:"Room Heater",category:"home",price:1599,rating:4.3,image:"images/home10.png"},
  {id:35,name:"Iron Box",category:"home",price:999,rating:4.2,image:"images/home11.png"},
  {id:36,name:"LED Bulb Pack",category:"home",price:699,rating:4.0,image:"images/home12.png"},
  {id:37,name:"Air Fryer",category:"home",price:15999,rating:4.7,image:"images/home13.png"},

  /* 13 snacks */
  {id:38,name:"Chips",category:"snacks",price:99,rating:4.4,image:"images/snack1.png"},
  {id:39,name:"Chocolate Bar",category:"snacks",price:149,rating:4.6,image:"images/snack2.png"},
  {id:40,name:"Cookies",category:"snacks",price:199,rating:4.5,image:"images/snack3.png"},
  {id:41,name:"Peanut Pack",category:"snacks",price:79,rating:4.1,image:"images/snack4.png"},
  {id:42,name:"Nachos",category:"snacks",price:129,rating:4.4,image:"images/snack5.png"},
  {id:43,name:"Trail Mix",category:"snacks",price:249,rating:4.7,image:"images/snack6.png"},
  {id:44,name:"Popcorn Tub",category:"snacks",price:159,rating:4.5,image:"images/snack7.png"},
  {id:45,name:"Candy Pack",category:"snacks",price:49,rating:4.0,image:"images/snack8.png"},
  {id:46,name:"Banana Chips",category:"snacks",price:79,rating:4.2,image:"images/snack9.png"},
  {id:47,name:"Protein Bar",category:"snacks",price:119,rating:4.3,image:"images/snack10.png"},
  {id:48,name:"Salted Nuts",category:"snacks",price:99,rating:4.2,image:"images/snack11.png"},
  {id:49,name:"Granola Bites",category:"snacks",price:159,rating:4.4,image:"images/snack12.png"},
  {id:50,name:"Chewing Gum",category:"snacks",price:29,rating:4.1,image:"images/snack13.png"}
];


/* ======= CART (localStorage) ======= */
const CART_KEY = 'capstone_cart_v1';
let cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');

/* ======= Helpers ======= */
const el = (sel) => document.querySelector(sel);
const els = (sel) => Array.from(document.querySelectorAll(sel));
const formatMoney = n => '₹' + Number(n).toLocaleString('en-IN');

/* ======= Theme switching (applies across pages) ======= */
function applyThemeClass(cls){
  document.body.classList.remove('theme-modern','theme-dark','theme-amazon','theme-flipkart');
  document.body.classList.add(cls);
  // save preference
  try { localStorage.setItem('capstone_theme', cls); } catch(e){}
}

function initThemeSelectors(){
  const selectors = els('#themeSelect, #themeSelectTop, #themeSelectCart');
  const saved = localStorage.getItem('capstone_theme') || 'theme-modern';
  applyThemeClass(saved);
  selectors.forEach(s => {
    s && (s.value = saved);
    s && s.addEventListener('change', (e) => applyThemeClass(e.target.value));
  });
}

/* ======= Product rendering (products.html) ======= */
function renderProductsGrid(items){
  const grid = el('#productGrid');
  if(!grid) return;
  grid.innerHTML = items.map(p => `
    <article class="product-card" role="listitem" tabindex="0" data-id="${p.id}" data-category="${p.category}" data-price="${p.price}" data-rating="${p.rating}">
      <img src="${p.image}" alt="${p.name}" loading="lazy" decoding="async">
      <h3>${p.name}</h3>
      <div class="muted">⭐ ${p.rating} • ${p.category}</div>
      <div class="price">${formatMoney(p.price)}</div>
      <button class="add-btn" data-id="${p.id}">Add to Cart</button>
    </article>
  `).join('');
  attachAddButtons();
}

/* attach "Add to Cart" handlers*/
function attachAddButtons(){
  els('.add-btn').forEach(btn => {
    btn.onclick = () => {
      const id = Number(btn.dataset.id);
      addToCartId(id);
    };
  });
}

/* ======= Search / Filter / Sort (products.html) ======= */
function initProductControls(){
  const search = el('#search');
  const filter = el('#filterCategory');
  const sort = el('#sort');
  if(!search || !filter || !sort) return;

  function apply(){
    let list = products.slice();

    // search
    const q = search.value.trim().toLowerCase();
    if(q) list = list.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));

    // category
    const cat = filter.value;
    if(cat !== 'all') list = list.filter(p => p.category === cat);

    // sort
    if(sort.value === 'price-asc') list.sort((a,b)=>a.price-b.price);
    if(sort.value === 'price-desc') list.sort((a,b)=>b.price-a.price);
    if(sort.value === 'rating-desc') list.sort((a,b)=>b.rating-b.rating);

    renderProductsGrid(list);

    el('#noResults') && (el('#noResults').classList.toggle('hidden', list.length > 0));
  }

  search.addEventListener('input', debounce(apply, 180));
  filter.addEventListener('change', apply);
  sort.addEventListener('change', apply);

  // initial
  apply();
}

/* simple debounce */
function debounce(fn, delay){
  let t;
  return function(...args){ clearTimeout(t); t = setTimeout(()=>fn.apply(this,args), delay); };
}

/* ======= CART MANAGEMENT ======= */
function saveCart(){ localStorage.setItem(CART_KEY, JSON.stringify(cart)); updateCartBadges(); }

function addToCartId(id){
  const product = products.find(p => p.id === id);
  if(!product) return;
  const existing = cart.find(i => i.id === id);
  if(existing) existing.qty = (existing.qty || 1) + 1;
  else cart.push({...product, qty:1});
  saveCart();
  flashMessage('Added to cart');
}

function removeFromCart(id){
  cart = cart.filter(i => i.id !== id);
  saveCart();
}

function changeQty(id, delta){
  const item = cart.find(c => c.id === id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0) removeFromCart(id);
  saveCart();
}

/* render cart list on cart.html */
function renderCartList(){
  const list = el('#cartList');
  if(!list) return;
  list.innerHTML = '';
  let total = 0;
  if(cart.length === 0){
    list.innerHTML = '<li class="muted">Your cart is empty.</li>';
  } else {
    cart.forEach(item => {
      total += item.price * (item.qty || 1);
      list.innerHTML += `
        <li class="cart-item">
          <img src="${item.image}" alt="${item.name}" loading="lazy" width="72" height="72">
          <div style="flex:1">
            <div>${item.name}</div>
            <div class="muted">₹${item.price} × ${item.qty || 1}</div>
            <div style="margin-top:8px">
              <button onclick="changeQty(${item.id}, -1)" class="btn-small">-</button>
              <button onclick="changeQty(${item.id}, 1)" class="btn-small">+</button>
              <button onclick="removeFromCart(${item.id})" class="btn-small btn-danger">Remove</button>
            </div>
          </div>
        </li>
      `;
    });
  }
  el('#cartTotal') && (el('#cartTotal').textContent = formatMoney(total));
}

/* display small toast */
function flashMessage(msg){
  // simple console fallback — implement lightweight toast if you want
  try { console.info(msg); } catch(e){}
  updateCartBadges();
}

/* update header badge(s) */
function updateCartBadges(){
  const count = cart.reduce((s,i)=>s+(i.qty||1),0);
  els('#cart-badge,#cart-badge-2').forEach(n => n && (n.textContent = count));
}

/* ========== INITIALIZATION ========== */
function init(){
  // theme selectors (if present)
  initThemeSelectors();

  // render products on products page
  renderProductsGrid(products);

  // attach controls if on products page
  initProductControls();

  // attach cart rendering if on cart page
  renderCartList();
  updateCartBadges();

  // header badge refresh
  setInterval(updateCartBadges, 1500); // keep it in sync across tabs (simple)
}

/* run once DOM is ready */
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();

/* Expose helpers to window for inline onclick usage in generated markup */
window.addToCartId = addToCartId;
window.changeQty = changeQty;
window.removeFromCart = removeFromCart;
window.applyThemeClass = applyThemeClass;


