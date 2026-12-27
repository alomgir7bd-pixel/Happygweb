/* =====================================================
   ১. সেটিংস — শুধু এই অংশটা আপনার তথ্য দিয়ে বদলান
   ===================================================== */
const CONFIG = {
  whatsapp: '8801922261868',          // আপনার WhatsApp নম্বর: 880 দিয়ে, + ছাড়া
  phone: '01922261868',
  email: '',
  address: 'ঢাকা, বাংলাদেশ',
  facebook: 'https://facebook.com/',  // আপনার পেজের লিংক
  instagram: 'https://instagram.com/',
  messenger: '',                      // যেমন https://m.me/আপনার-পেজ — খালি থাকলে নীল বাটন facebook লিংকে যাবে
  // Supabase → Project Settings → API থেকে। খালি থাকলে নিচের ডেমো প্রোডাক্ট দেখাবে।
  // এখানে শুধু "anon / publishable" key দিন, কখনো service_role / secret key নয়।
  supabaseUrl: 'https://mpftrnycvwoqooxuhbil.supabase.co',
  supabaseAnonKey: 'sb_publishable_Ndza8y9YaFsGokvq8vlJjA_VpnoDKcp'
};

const DELIVERY = { inside: { label: 'ঢাকার ভেতরে', fee: 80 }, outside: { label: 'ঢাকার বাইরে', fee: 150 } };

const POLICIES = {
  return: ['রিটার্ন পলিসি', 'পণ্য হাতে পাওয়ার সময় চেক করে নিন। ভুল বা ত্রুটিপূর্ণ পণ্য পেলে ৩ দিনের মধ্যে WhatsApp-এ জানান। ব্যবহার করা বা ধোয়া পণ্য ফেরত নেওয়া হয় না।'],
  delivery: ['ডেলিভারি পলিসি', 'ঢাকার ভেতরে ডেলিভারি চার্জ ৳৮০, ঢাকার বাইরে ৳১৫০। সাধারণত ঢাকায় ১–৩ দিন এবং ঢাকার বাইরে ৩–৫ দিন সময় লাগে।'],
  about: ['About us', 'SIMORINA FASHION — ঢাকা থেকে লেডিস থ্রি-পিস। এমব্রয়ডারি, প্রিন্ট আর পার্টি ওয়্যার, সারা বাংলাদেশে ডেলিভারি।'],
  faq: ['FAQs', '<b>কীভাবে অর্ডার করব?</b><br>প্রোডাক্ট কার্টে যোগ করে নাম, ফোন ও ঠিকানা দিন, তারপর WhatsApp-এ মেসেজটি Send করুন।<br><br><b>ডেলিভারি চার্জ কত?</b><br>ঢাকার ভেতরে ৳৮০, বাইরে ৳১৫০।<br><br><b>কত দিনে পাব?</b><br>সাধারণত ঢাকায় ১–৩ দিন, ঢাকার বাইরে ৩–৫ দিন।<br><br><b>পেমেন্ট কীভাবে করব?</b><br>অনলাইন পেমেন্ট আপাতত বন্ধ। বিস্তারিত WhatsApp-এ জেনে নিন।'],
  track: ['Track order', 'অর্ডারের অবস্থা জানতে আপনার অর্ডার আইডি (যেমন #ORD-AB12) WhatsApp-এ পাঠান।'],
  contact: ['Contact us', 'WhatsApp-এ মেসেজ করুন অথবা কল করুন।'],
  privacy: ['Privacy policy', 'অর্ডার করার সময় দেওয়া আপনার নাম, ফোন নম্বর ও ঠিকানা আমাদের ডেটাবেসে (Supabase) সংরক্ষণ করা হয় এবং WhatsApp মেসেজে যুক্ত হয়। অর্ডার নিশ্চিত ও ডেলিভারি করতে এগুলো ব্যবহার করা হয়। রিভিউ দিলে আপনার নাম, পেশা, রেটিং ও মন্তব্য অনুমোদনের পর সাইটে সবাই দেখতে পাবেন। আপনার তথ্য মুছতে চাইলে আমাদের জানান।'],
  cookie: ['Cookie policy', 'আপনার কার্ট মনে রাখতে ব্রাউজারের লোকাল স্টোরেজ ব্যবহার করা হয়। সাইটে বিজ্ঞাপন ট্র্যাকার নেই। ফন্ট ও প্রয়োজনীয় লাইব্রেরি Google Fonts এবং jsDelivr থেকে লোড হয়।']
};

const CATEGORIES = { all: 'All', new: 'New', ready: 'Ready to Wear', unstitched: 'Unstitched', party: 'Party Wear', kids: "Kids' Wear" };
const SIZES = ['Unstitched', 'S', 'M', 'L', 'XL'];
const STITCHED_SIZES = SIZES.filter(s => s !== 'Unstitched');
const STATUSES = ['Pending', 'Confirmed', 'Delivered', 'Cancelled'];

/* =====================================================
   ২. ডেমো প্রোডাক্ট — দাম, ফেব্রিক ঠিক করে নিন
   ===================================================== */
const img = (name, n) => Array.from({ length: n }, (_, i) => `assets/images/products/${name}-${i + 1}.jpg`);
const DEMO = [
  { id: 'simorina-grey', title: 'গ্রে পেইজলি এমব্রয়ডারি থ্রি-পিস', price: 2850, sale_price: 2450, fabric: 'Lawn', work: 'গলা ও বুকে রঙিন সুতার এমব্রয়ডারি ও সিকোয়েন্স, প্রিন্টেড ওড়না', categories: ['new', 'unstitched'], colors: ['Grey'], sizes: ['Unstitched'], images: img('grey', 3), in_stock: true },
  { id: 'simorina-pink', title: 'রানি পিংক সিকোয়েন্স পার্টি থ্রি-পিস', price: 4500, sale_price: 3950, fabric: 'Silk blend', work: 'গোল্ডেন সিকোয়েন্স জাল নকশা, কাজ করা অর্গানজা ওড়না', categories: ['new', 'unstitched', 'party'], colors: ['Pink'], sizes: ['Unstitched'], images: img('pink', 4), in_stock: true },
  { id: 'simorina-purple', title: 'রয়্যাল পার্পল অর্গানজা থ্রি-পিস', price: 5200, sale_price: null, fabric: 'Organza', work: 'ইয়োক ও হাতায় গোল্ডেন-নেভি এমব্রয়ডারি', categories: ['unstitched', 'party'], colors: ['Purple'], sizes: ['Unstitched'], images: img('purple', 4), in_stock: true }
];

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const tk = n => '৳' + Number(n).toLocaleString('en-IN');
const finalPrice = p => p.sale_price ?? p.price;
const priceHTML = p => `<span class="price"><b>${tk(finalPrice(p))}</b>${p.sale_price != null && p.sale_price < p.price ? `<s>${tk(p.price)}</s>` : ''}</span>`;
/* Ready to Wear = Stitched, Unstitched = Unstitched */
const typeOf = p => p.categories.includes('unstitched') ? 'Unstitched' : p.categories.includes('ready') ? 'Stitched' : '';
const typeBadge = p => typeOf(p) ? `<span class="type-badge">${typeOf(p)}</span>` : '';
const list = v => String(v).split(',').map(s => s.trim()).filter(Boolean);
const store = {
  get() { try { return JSON.parse(localStorage.getItem('simorina-cart')) || []; } catch { return []; } },
  set(v) { try { localStorage.setItem('simorina-cart', JSON.stringify(v)); } catch {} }
};
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => (t.hidden = true), 3000);
}

let db = null, products = [], cart = store.get();
const view = { category: 'all', q: '' };

/* ---------- Supabase (CDN থেকে, কোনো build লাগে না) ---------- */
function loadSupabase() {
  if (!CONFIG.supabaseUrl || !CONFIG.supabaseAnonKey) return Promise.resolve(null);
  return new Promise(resolve => {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
    s.onload = () => resolve(window.supabase.createClient(CONFIG.supabaseUrl, CONFIG.supabaseAnonKey));
    s.onerror = () => resolve(null);
    document.head.append(s);
  });
}

async function loadProducts() {
  if (db) {
    const { data, error } = await db.from('products').select('*').order('created_at', { ascending: false });
    if (!error) return data;
    console.error(error);
  }
  return DEMO;
}

/* ---------- listing ---------- */
function renderTabs() {
  $('#nav').innerHTML = Object.entries(CATEGORIES).map(([k, v]) => `<button data-cat="${k}" class="${view.category === k ? 'on' : ''}">${v}</button>`).join('');
}

function showCategory(category) {
  Object.assign(view, { category, q: '' });
  $('#search').value = '';
  renderTabs(); renderGrid();
  if (category === 'all') window.scrollTo({ top: 0 }); else $('#products').scrollIntoView();
}

/* হোমপেজের সেকশন: [ক্যাটাগরি, ছোট লেখা, বড় লেখা, ব্যাকগ্রাউন্ড] */
const SECTIONS = [
  ['new', 'Fresh in Store', 'New Arrivals', '#fbf6f4'],
  ['ready', 'Stitched & Ready', 'Stitched', '#f3f6f9'],
  ['unstitched', 'Cut to Your Measure', 'Unstitched', '#f9f6ee'],
  ['kids', 'Ready to Wear', 'Kids Wear', '#fbf6f4']
];

const miniCard = (p, isNew) => `
  <button class="mini" data-open="${esc(p.id)}">
    <span class="mini-pic">
      <img src="${esc(p.images[0])}" alt="" loading="lazy">
      ${!p.in_stock ? '<span class="type-badge">Out of Stock</span>' : isNew ? '<span class="type-badge">New</span>' : ''}
    </span>
    <span class="mini-name">${esc(p.title)}</span>
    ${priceHTML(p)}
  </button>`;

function renderSections() {
  $('#sections').innerHTML = SECTIONS.map(([key, eyebrow, title, bg]) => {
    const items = products.filter(p => p.categories.includes(key)).slice(0, 12);
    if (!items.length) return ''; // খালি সেকশন দেখায় না
    return `<section class="sec" style="background:${bg}"><div class="wrap">
      <p class="sec-eyebrow">${eyebrow}</p>
      <h2 class="sec-title">${title}</h2>
      <div class="sec-bar">
        <button data-cat="${key}">View all ›</button>
        <button class="arrow" data-slide="-1" aria-label="আগেরগুলো">‹</button>
        <button class="arrow" data-slide="1" aria-label="পরেরগুলো">›</button>
      </div>
      <div class="sec-row">${items.map(p => miniCard(p, key === 'new')).join('')}</div>
    </div></section>`;
  }).join('');
}

/* হোমে সেকশন, আর ক্যাটাগরি/সার্চ/"/product/" হলে পুরো তালিকা */
function layout() {
  const single = onProductPath() && !!productId(), other = onBlogPath();
  const home = !onProductPath() && !other && view.category === 'all' && !view.q.trim();
  $('#sections').hidden = !home;
  $('#community').hidden = !home;
  $('#products').hidden = single || home || other;
}

function renderGrid() {
  const q = view.q.trim().toLowerCase();
  const items = products.filter(p =>
    (view.category === 'all' || p.categories.includes(view.category)) &&
    (!q || [p.title, p.fabric, p.work, ...p.colors].join(' ').toLowerCase().includes(q)));
  $('#listTitle').textContent = q ? 'Search' : view.category === 'all' ? 'All Products' : CATEGORIES[view.category];
  layout();

  $('#grid').innerHTML = items.map(p => `
    <article class="card">
      <button class="pic" data-open="${esc(p.id)}" aria-label="${esc(p.title)}">
        <img src="${esc(p.images[0])}" alt="${esc(p.title)}" loading="lazy">
        ${typeBadge(p)}
        ${!p.in_stock ? '<span class="tag out">Out of Stock</span>' : p.sale_price != null && p.sale_price < p.price ? `<span class="tag">-${Math.round((1 - p.sale_price / p.price) * 100)}%</span>` : ''}
      </button>
      <div class="card-body">
        <h3>${esc(p.title)}</h3>
        ${priceHTML(p)}
        <button class="btn ghost" data-open="${esc(p.id)}">View Details</button>
        <button class="btn" data-open="${esc(p.id)}" ${p.in_stock ? '' : 'disabled'}>Add to Cart</button>
      </div>
    </article>`).join('') || '<p class="empty">কোনো প্রোডাক্ট পাওয়া যায়নি।</p>';
}

/* ---------- hero banner ---------- */
const FALLBACK_HERO = {
  eyebrow: '', headline: 'SIMORINA FASHION',
  subheadline: 'Colorful Elegance Always',
  cta_label: 'Shop Now', cta_link: '#products', image_url: 'assets/images/products/pink-3.jpg'
};

/* বড় লেখা ছবির ভেতরেই থাকে; ওপরে শুধু ছোট লেখা আর Shop Now */
const heroHTML = (b, preview) => `
  <img class="hero-bg" src="${esc(b.image_url || FALLBACK_HERO.image_url)}" alt="${esc(b.headline || 'SIMORINA FASHION')}">
  <div class="hero-over">
    ${b.subheadline ? `<p>${esc(b.subheadline)}</p>` : ''}
    <a href="#products" class="shop-now" ${preview ? '' : `data-cta="${esc(b.cta_link)}"`}>${esc(b.cta_label || 'Shop Now')} →</a>
  </div>`;

const MAX_SLIDES = 5, SLIDE_MS = 4000;

async function loadHero() {
  if (db) {
    try {
      const { data, error } = await db.from('hero_banners').select('*').eq('is_active', true)
        .order('sort_order').order('created_at', { ascending: false }).limit(MAX_SLIDES).abortSignal(AbortSignal.timeout(8000));
      if (error) console.error(error);
      else if (data.length) return data;
    } catch (e) { console.error(e); }
  }
  return [FALLBACK_HERO];
}

function renderHero(banners) {
  const el = $('#hero');
  el.removeAttribute('aria-busy');
  el.className = 'wrap slider';
  el.innerHTML = banners.map((b, i) => `<div class="hero slide${i ? '' : ' on'}">${heroHTML(b)}</div>`).join('') +
    (banners.length > 1 ? `<div class="dots">${banners.map((_, i) => `<button class="${i ? '' : 'on'}" aria-label="ব্যানার ${i + 1}"></button>`).join('')}</div>` : '');
  $$('img', el).forEach(image => (image.onerror = () => { image.onerror = null; image.src = FALLBACK_HERO.image_url; }));
  if (banners.length < 2) return;

  const slides = $$('.slide', el), dots = $$('.dots button', el);
  let current = 0, timer;
  const show = n => {
    current = (n + slides.length) % slides.length;
    slides.forEach((x, i) => x.classList.toggle('on', i === current));
    dots.forEach((x, i) => x.classList.toggle('on', i === current));
    clearInterval(timer);
    timer = setInterval(() => show(current + 1), SLIDE_MS);
  };
  dots.forEach((dot, i) => (dot.onclick = () => show(i)));
  /* মোবাইলে আঙুল দিয়ে ডানে-বামে টানলেও বদলাবে */
  let startX = 0;
  el.ontouchstart = e => (startX = e.touches[0].clientX);
  el.ontouchend = e => {
    const moved = e.changedTouches[0].clientX - startX;
    if (Math.abs(moved) > 50) show(current + (moved < 0 ? 1 : -1));
  };
  show(0);
}

/* "party", "#eid", "Eid Collection", "?category=casual" — সবই ক্যাটাগরি ফিল্টারে যায় */
const slug = v => String(v).toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
function categoryFor(link) {
  let v = String(link || '').trim();
  try { v = decodeURIComponent(v); } catch {}
  v = slug(v.replace(/^.*(#|[?&]cat(egory)?=|\/category\/)/i, ''));
  return Object.keys(CATEGORIES).find(k => k === v || slug(CATEGORIES[k]) === v);
}

function followLink(link) {
  const category = categoryFor(link);
  leaveProduct();
  if (!category && /^https:\/\//i.test(link)) return void (location.href = link);
  if (category && category !== 'all') return showCategory(category);
  showCategory('all');
  $('#sections').scrollIntoView();
}

/* ---------- customer reviews ও blog ---------- */
let reviews = [], posts = [], postsReady = false;
const stars = n => '★'.repeat(n) + `<i>${'★'.repeat(5 - n)}</i>`;
const postDate = d => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

const postCard = x => `
  <a class="post" href="/blog/${esc(x.id)}" data-nav>
    <img src="${esc(x.image_url || 'assets/images/brand/logo.png')}" alt="" loading="lazy">
    <span><b>${esc(x.title)}</b><small>${esc(postDate(x.created_at))}</small><em>Read More</em></span>
  </a>`;

async function loadCommunity() {
  if (db) {
    const [r, b] = await Promise.all([
      db.from('reviews').select('*').eq('is_approved', true).order('created_at', { ascending: false }).limit(20),
      db.from('blog_posts').select('*').eq('is_published', true).order('created_at', { ascending: false }).limit(50)
    ]);
    if (r.error) console.error(r.error); else reviews = r.data;
    if (b.error) console.error(b.error); else posts = b.data;
  }
  postsReady = true;
  renderCommunity();
  if (onBlogPath()) renderBlogPage();
}

function renderCommunity() {
  $('#community').innerHTML = `
    <section class="sec reviews"><div class="wrap">
      <p class="sec-eyebrow">Customer Reviews</p>
      <h2 class="sec-title">ক্রেতাদের মতামত</h2>
      ${reviews.length ? `<div class="review-row">${reviews.map(r => `
        <article class="review">
          <header><span class="quote">”</span><span class="who"><b>${esc(r.name)}</b><small>${esc(r.role)}</small></span><span class="avatar">${esc([...r.name.trim()][0].toUpperCase())}</span></header>
          <p>${esc(r.comment)}</p>
          <div class="stars">${stars(r.rating)}</div>
        </article>`).join('')}</div>` : '<p class="empty">প্রথম রিভিউটি আপনিই দিন।</p>'}
      <p class="center"><button class="btn" data-review>রিভিউ দিন</button></p>
    </div></section>
    ${posts.length ? `<section class="sec blogs"><div class="wrap">
      <div class="blog-head"><h2>Latest Blogs</h2><a href="/blog" data-nav>VIEW ALL</a></div>
      <div class="post-grid">${posts.slice(0, 4).map(postCard).join('')}</div>
    </div></section>` : ''}`;
}

function renderBlogPage() {
  const page = $('#blogPage'), id = location.pathname.split('/')[2];
  if (!postsReady) { page.innerHTML = '<p class="empty">লোড হচ্ছে...</p>'; return; }
  if (!id) {
    document.title = 'Blog — SIMORINA FASHION';
    page.innerHTML = `<h2 class="sec-title">Blog</h2>` + (posts.length ? `<div class="post-grid">${posts.map(postCard).join('')}</div>` : '<p class="empty">এখনো কোনো ব্লগ প্রকাশ হয়নি।</p>');
    return;
  }
  const x = posts.find(p => String(p.id) === id);
  if (!x) { page.innerHTML = '<p class="empty">লেখাটি পাওয়া যায়নি। <a href="/blog" data-nav>সব ব্লগ দেখুন</a></p>'; return; }
  document.title = `${x.title} — SIMORINA FASHION`;
  page.innerHTML = `<article class="article">
    <p class="crumbs"><a href="/" data-nav>Home</a> › <a href="/blog" data-nav>Blog</a></p>
    <h1>${esc(x.title)}</h1><small>${esc(postDate(x.created_at))}</small>
    ${x.image_url ? `<img src="${esc(x.image_url)}" alt="">` : ''}
    <div class="body">${esc(x.body)}</div>
  </article>`;
}

function openReviewForm() {
  openModal(`<h2>রিভিউ দিন</h2>
    <form class="form" id="reviewForm" novalidate>
      <label>আপনার নাম<input type="text" name="name" maxlength="60" autocomplete="name"></label>
      <label>পেশা (ইচ্ছা হলে)<input type="text" name="role" maxlength="60" placeholder="যেমন: শিক্ষিকা"></label>
      <fieldset class="rate"><legend>রেটিং</legend>${[5, 4, 3, 2, 1].map(n => `<input type="radio" name="rating" value="${n}" id="r${n}"><label for="r${n}" aria-label="${n} তারা">★</label>`).join('')}</fieldset>
      <label>আপনার মতামত<textarea name="comment" rows="4" maxlength="600"></textarea></label>
      <input type="text" name="website" class="trap" tabindex="-1" autocomplete="off" aria-hidden="true">
      <small>নাম, পেশা, রেটিং ও মতামত অনুমোদনের পর সাইটে সবাই দেখতে পাবেন।</small>
      <p class="error" id="reviewError" role="alert"></p>
      <button class="btn full">জমা দিন</button>
    </form>`);
  const f = $('#reviewForm');
  f.oninput = () => ($('#reviewError').textContent = '');
  f.onsubmit = async e => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(f)), button = $('button.btn', f);
    const row = { name: v.name.trim(), role: v.role.trim(), rating: Number(v.rating), comment: v.comment.trim() };
    const error = row.name.length < 2 ? 'আপনার নাম লিখুন।' : !row.rating ? 'তারায় চাপ দিয়ে রেটিং দিন।' : row.comment.length < 5 ? 'আপনার মতামত লিখুন।' : '';
    $('#reviewError').textContent = error;
    if (error) return;
    button.disabled = true; button.textContent = 'জমা হচ্ছে...';
    let failed = !db;
    if (db && !v.website) { // website ঘরটি শুধু বট পূরণ করে
      try { failed = !!(await db.from('reviews').insert(row).abortSignal(AbortSignal.timeout(8000))).error; }
      catch { failed = true; }
    }
    if (failed) {
      button.disabled = false; button.textContent = 'জমা দিন';
      $('#reviewError').textContent = 'জমা হয়নি। একটু পরে আবার চেষ্টা করুন।';
      return;
    }
    f.outerHTML = '<p>ধন্যবাদ! আপনার রিভিউ পেয়েছি, অনুমোদনের পর সাইটে দেখা যাবে।</p>';
  };
}
document.addEventListener('click', e => {
  if (e.target.closest('[data-review]')) return openReviewForm();
  const a = e.target.closest('a[data-nav]');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  go(a.getAttribute('href'));
});

/* ---------- layers ---------- */
function closeAll() {
  $('#modal').hidden = true;
  $('#drawer').classList.remove('open');
  $('#overlay').hidden = true;
  document.body.classList.remove('locked');
}
function showLayer() { $('#overlay').hidden = false; document.body.classList.add('locked'); }

function openModal(html) {
  const m = $('#modal');
  m.innerHTML = `<div class="head"><span></span><button class="close" data-close aria-label="বন্ধ করুন">×</button></div>${html}`;
  m.hidden = false; m.scrollTop = 0; showLayer();
}

/* ---------- share ও related ---------- */
const productURL = id => `${location.origin}/product/${encodeURIComponent(id)}`;

/* ---------- route: /  এবং  /product/<id> ---------- */
const onProductPath = () => /^\/product(\/|$)/.test(location.pathname);
const onBlogPath = () => /^\/blog(\/|$)/.test(location.pathname);
const onSubPath = () => /^\/(product|blog|review)(\/|$)/.test(location.pathname);
const productId = () => { try { return decodeURIComponent(location.pathname.split('/')[2] || ''); } catch { return ''; } };

function route() {
  const page = $('#productPage'), id = productId(), single = onProductPath() && !!id;
  page.hidden = !single;
  $('#hero').hidden = onProductPath() || onBlogPath(); // /product/ — শুধু সব প্রোডাক্টের তালিকা
  $('#blogPage').hidden = !onBlogPath();
  layout();
  document.title = 'SIMORINA FASHION — লেডিস থ্রি-পিস';
  if (single) openProduct(id); else page.innerHTML = '';
  if (onBlogPath()) renderBlogPage();
  if (/^\/review\/?$/.test(location.pathname)) openReviewForm();
}
function go(path) {
  closeAll();
  history.pushState(null, '', path);
  route();
  window.scrollTo({ top: 0, behavior: 'instant' });
}
/* প্রোডাক্ট পেজ থেকে ক্যাটাগরি/সার্চ ব্যবহার করলে তালিকায় ফেরা */
const leaveProduct = () => { if (onSubPath()) go('/'); };
window.addEventListener('popstate', () => { closeAll(); route(); });
async function shareProduct(p) {
  const url = productURL(p.id);
  if (navigator.share) {
    try { return await navigator.share({ title: p.title, text: `${p.title} — ${tk(finalPrice(p))}`, url }); }
    catch (e) { if (e.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(url); toast('প্রোডাক্টের লিংক কপি হয়েছে ✓'); }
  catch { prompt('লিংকটি কপি করুন', url); }
}

/* একই ক্যাটাগরির প্রোডাক্ট আগে, তারপর বাকিগুলো */
function relatedHTML(p) {
  const score = x => (x.in_stock ? 10 : 0) + x.categories.filter(c => c !== 'new' && p.categories.includes(c)).length;
  const items = products.filter(x => x.id !== p.id).sort((a, b) => score(b) - score(a)).slice(0, 4);
  if (!items.length) return '';
  return `<section class="related"><h3>Related Products</h3><div class="related-grid">${items.map(x => `
    <button data-open="${esc(x.id)}">
      <img src="${esc(x.images[0])}" alt="" loading="lazy">
      <span>${esc(x.title)}</span>
      ${priceHTML(x)}
    </button>`).join('')}</div></section>`;
}

/* ---------- product detail ---------- */
function openProduct(id) {
  const page = $('#productPage');
  const p = products.find(x => String(x.id) === id);
  if (!p) { page.innerHTML = '<p class="empty">প্রোডাক্টটি পাওয়া যায়নি। <a href="/">সব প্রোডাক্ট দেখুন</a></p>'; return; }
  document.title = `${p.title} — SIMORINA FASHION`;
  // একটি মাত্র অপশন থাকলে আগেই বেছে রাখা হয়, সাইজ কাস্টমারকে বাছতে হবে
  const sel = { size: p.sizes.length === 1 ? p.sizes[0] : '', color: p.colors.length === 1 ? p.colors[0] : '', qty: 1 };
  const chips = (key, values) => `<div class="chips">${values.map(v => `<button type="button" data-${key}="${esc(v)}" class="${sel[key] === v ? 'on' : ''}">${esc(v)}</button>`).join('')}</div>`;

  page.innerHTML = `<p class="crumbs"><a href="/">Home</a> › ${esc(p.title)}</p><div class="detail">
    <div>
      <div class="zoom" id="zoom"><img src="${esc(p.images[0])}" alt="${esc(p.title)}">${typeBadge(p)}</div>
      <div class="thumbs">${p.images.map((s, i) => `<button data-thumb="${esc(s)}" class="${i ? '' : 'on'}"><img src="${esc(s)}" alt="ছবি ${i + 1}"></button>`).join('')}</div>
    </div>
    <div class="info">
      ${typeOf(p) ? `<p class="type-label">${typeOf(p)}</p>` : ''}
      <h2>${esc(p.title)}</h2>
      <button type="button" class="share" data-share><svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>Share</button>
      ${priceHTML(p)}
      <dl>
        <dt>ফেব্রিক</dt><dd>${esc(p.fabric)}</dd>
        <dt>কাজ</dt><dd>${esc(p.work)}</dd>
        <dt>স্টক</dt><dd>${p.in_stock ? '✅ In Stock' : '❌ Out of Stock'}</dd>
      </dl>
      <div><b>Size</b>${chips('size', p.sizes)}</div>
      <div><b>Color</b>${chips('color', p.colors)}</div>
      <div class="row" style="justify-content:flex-start"><b>Qty</b><span class="qty"><button data-q="-1">−</button><span id="q">1</span><button data-q="1">+</button></span></div>
      <p class="error" id="pickError"></p>
      <button class="btn ghost full" data-add ${p.in_stock ? '' : 'disabled'}>Add to Cart</button>
      <button class="btn full" data-buy ${p.in_stock ? '' : 'disabled'}>Buy Now</button>
    </div>
  </div>${relatedHTML(p)}`;

  const zoom = $('#zoom'), big = $('img', zoom);
  const move = e => {
    const r = zoom.getBoundingClientRect();
    big.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`;
  };
  zoom.onpointerenter = e => e.pointerType === 'mouse' && zoom.classList.add('on');
  zoom.onpointerleave = e => e.pointerType === 'mouse' && zoom.classList.remove('on');
  zoom.onpointermove = move;
  zoom.onclick = e => { move(e); if (e.pointerType !== 'mouse') zoom.classList.toggle('on'); };

  $('#productPage .detail').onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if ('share' in d) {
      shareProduct(p);
    } else if (d.thumb) {
      big.src = d.thumb;
      $$('.thumbs button').forEach(x => x.classList.toggle('on', x === b));
    } else if (d.size || d.color) {
      sel[d.size ? 'size' : 'color'] = d.size || d.color;
      $$('button', b.parentElement).forEach(x => x.classList.toggle('on', x === b));
    } else if (d.q) {
      sel.qty = Math.min(20, Math.max(1, sel.qty + Number(d.q)));
      $('#q').textContent = sel.qty;
    } else if ('add' in d || 'buy' in d) {
      if (!sel.size || !sel.color) { $('#pickError').textContent = 'অনুগ্রহ করে সাইজ ও রং বেছে নিন।'; return; }
      addToCart(p, sel);
      $('#pickError').textContent = '';
      if ('buy' in d) openCart(); else toast('কার্টে যোগ হয়েছে ✓');
    }
  };
}

/* ---------- cart ---------- */
function addToCart(p, { size, color, qty }) {
  const found = cart.find(i => i.product_id === p.id && i.size === size && i.color === color);
  if (found) found.qty = Math.min(20, found.qty + qty);
  else cart.push({ product_id: p.id, name: p.title, image: p.images[0], size, color, qty, price: finalPrice(p) });
  saveCart();
}
function saveCart() {
  store.set(cart);
  $('#cartCount').textContent = $('#cartCount2').textContent = cart.reduce((n, i) => n + i.qty, 0);
}
/* পুরনো কার্টে থাকা দাম/স্টক হালনাগাদ করা */
function syncCart() {
  cart = cart.flatMap(i => {
    const p = products.find(x => x.id === i.product_id);
    return p && p.in_stock && p.sizes.includes(i.size) ? [{ ...i, price: finalPrice(p), name: p.title }] : [];
  });
  saveCart();
}

const form = { name: '', phone: '', address: '', area: '' };
const drawerHead = title => `<div class="head"><h2>${title}</h2><button class="close" data-close aria-label="বন্ধ করুন">×</button></div>`;

function totals() {
  const subtotal = cart.reduce((n, i) => n + i.price * i.qty, 0);
  const fee = DELIVERY[form.area]?.fee;
  return { subtotal, fee, total: subtotal + (fee || 0) };
}
function totalsHTML() {
  const t = totals();
  return `<div class="row"><span>Subtotal</span><span>${tk(t.subtotal)}</span></div>
    <div class="row"><span>Delivery Charge</span><span>${t.fee ? tk(t.fee) : 'এলাকা বেছে নিন'}</span></div>
    <div class="row grand"><span>Grand Total</span><span>${tk(t.total)}</span></div>`;
}

function renderCart() {
  const d = $('#drawer');
  if (!cart.length) { d.innerHTML = drawerHead('আপনার কার্ট') + '<p class="empty">কার্ট খালি আছে।</p>'; return; }
  d.innerHTML = drawerHead('আপনার কার্ট') + cart.map((i, n) => `
    <div class="item">
      <img src="${esc(i.image)}" alt="">
      <div>
        <b>${esc(i.name)}</b>
        <div>Size: ${esc(i.size)} · Color: ${esc(i.color)}</div>
        <div class="row">
          <span class="qty"><button data-inc="${n}" data-by="-1">−</button><span>${i.qty}</span><button data-inc="${n}" data-by="1">+</button></span>
          <b>${tk(i.price * i.qty)}</b>
        </div>
        <button class="link" data-remove="${n}">Remove</button>
      </div>
    </div>`).join('') + `
    <form class="form" id="checkout" novalidate>
      <label>পুরো নাম (Full Name)<input type="text" name="name" autocomplete="name" maxlength="80" value="${esc(form.name)}"></label>
      <label>মোবাইল নম্বর (Phone)<input type="tel" name="phone" autocomplete="tel" placeholder="01XXXXXXXXX" value="${esc(form.phone)}"></label>
      <label>পূর্ণ ঠিকানা (Delivery Address)<textarea name="address" rows="3" autocomplete="street-address" maxlength="400">${esc(form.address)}</textarea></label>
      <fieldset><legend>Delivery Area</legend>
        ${Object.entries(DELIVERY).map(([k, v]) => `<label><input type="radio" name="area" value="${k}" ${form.area === k ? 'checked' : ''}> ${v.label}: ${tk(v.fee)}</label>`).join('')}
      </fieldset>
      <div class="totals" id="totals">${totalsHTML()}</div>
      <p class="error" id="formError" role="alert"></p>
      <button class="btn wa full" id="confirm">Confirm Order on WhatsApp</button>
    </form>`;

  const f = $('#checkout');
  f.oninput = () => {
    Object.assign(form, Object.fromEntries(new FormData(f)));
    $('#totals').innerHTML = totalsHTML();
  };
  f.onsubmit = e => { e.preventDefault(); placeOrder(); };
}
function openCart() { renderCart(); $('#drawer').classList.add('open'); showLayer(); }

/* ---------- order ---------- */
const orderCode = () => '#ORD-' + Array.from(crypto.getRandomValues(new Uint8Array(4)), n => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[n % 32]).join('');

async function placeOrder() {
  const phone = form.phone.replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d)).replace(/[\s-]/g, '').replace(/^\+?88/, '');
  const error = form.name.trim().length < 2 ? 'আপনার নাম লিখুন।'
    : !/^01[3-9]\d{8}$/.test(phone) ? 'সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন।'
    : form.address.trim().length < 8 ? 'পূর্ণ ঠিকানা লিখুন।'
    : !DELIVERY[form.area] ? 'ডেলিভারি এলাকা বেছে নিন।' : '';
  $('#formError').textContent = error;
  if (error) return;

  const button = $('#confirm');
  button.disabled = true; button.textContent = 'অপেক্ষা করুন...';

  const t = totals();
  const order = {
    order_code: orderCode(), customer_name: form.name.trim(), phone, address: form.address.trim(), delivery_area: form.area,
    items: cart.map(({ image, ...i }) => i), subtotal: t.subtotal, delivery_charge: t.fee, total: t.total
  };

  if (db) {
    try {
      let result;
      for (let tries = 0; tries < 3; tries++) {
        result = await db.from('orders').insert(order).abortSignal(AbortSignal.timeout(8000));
        if (result.error?.code !== '23505') break; // একই কোড পড়লে নতুন কোড
        order.order_code = orderCode();
      }
      if (result.error?.message.includes('unavailable')) {
        button.disabled = false; button.textContent = 'Confirm Order on WhatsApp';
        $('#formError').textContent = 'কার্টের একটি পণ্য আর স্টকে নেই। পেজ রিফ্রেশ করুন।';
        return;
      }
      // অন্য সমস্যা হলেও অর্ডার আটকাবে না, WhatsApp-এ পৌঁছাবে
      if (result.error) console.error(result.error);
    } catch (e) { console.error(e); }
  }

  const message = [
    `🛍️ নতুন অর্ডার — SIMORINA FASHION`,
    `Order ID: ${order.order_code}`, '',
    `নাম: ${order.customer_name}`, `ফোন: ${order.phone}`, `ঠিকানা: ${order.address}`,
    `Delivery Area: ${DELIVERY[form.area].label}`, '',
    'পণ্য:',
    ...order.items.map((i, n) => `${n + 1}. ${i.name}\n   Size: ${i.size} | Color: ${i.color} | Qty: ${i.qty} | ${tk(i.price)} × ${i.qty} = ${tk(i.price * i.qty)}`),
    '', `Subtotal: ${tk(order.subtotal)}`, `Delivery Charge: ${tk(order.delivery_charge)}`, `Grand Total: ${tk(order.total)}`
  ].join('\n');
  const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;

  cart = []; saveCart();
  $('#drawer').innerHTML = drawerHead('অর্ডার') + `
    <div class="success">
      <div class="tick">✓</div>
      <h2>ধন্যবাদ!</h2>
      <p>আপনার অর্ডার আইডি <b>${order.order_code}</b></p>
      <p>অর্ডারটি নিশ্চিত করতে WhatsApp-এ মেসেজটি <b>Send</b> করুন।</p>
      <a class="btn wa" href="${esc(url)}" target="_blank" rel="noopener">WhatsApp খুলুন</a>
      <button class="btn ghost" data-close>আরও কেনাকাটা করুন</button>
    </div>`;
  // Facebook-এর ভেতরের ব্রাউজারে popup আটকে যায়, তাই একই ট্যাবে খোলা হয়
  setTimeout(() => (location.href = url), 900);
}

/* ---------- admin ---------- */
const isAdminRoute = () => /\/admin\/?$/.test(location.pathname) || location.hash === '#admin';
let adminTab = 'products';

async function renderAdmin() {
  const el = $('#admin');
  if (!db) {
    el.innerHTML = `<div class="panel narrow"><h2>Admin Panel</h2><p>Supabase এখনো যুক্ত করা হয়নি। <b>script.js</b> ফাইলের উপরে <b>supabaseUrl</b> ও <b>supabaseAnonKey</b> বসান।</p><p><a href="./">← দোকানে ফিরুন</a></p></div>`;
    return;
  }
  const { data: { session } } = await db.auth.getSession();
  if (!session) {
    el.innerHTML = `<form class="panel form narrow" id="login"><h2>Admin Login</h2>
      <label>Email<input type="email" name="email" required autocomplete="username"></label>
      <label>Password<input type="password" name="password" required autocomplete="current-password"></label>
      <p class="error" id="loginError"></p><button class="btn">Login</button></form>`;
    $('#login').onsubmit = async e => {
      e.preventDefault();
      const { error } = await db.auth.signInWithPassword(Object.fromEntries(new FormData(e.target)));
      if (error) $('#loginError').textContent = error.message; else renderAdmin();
    };
    return;
  }
  const { data: isAdmin } = await db.rpc('is_admin');
  el.innerHTML = `<div class="head"><h2>Admin Panel</h2><button class="btn ghost" id="logout">Logout</button></div>
    <div class="tabs"><button data-tab="products" class="${adminTab === 'products' ? 'on' : ''}">Products</button><button data-tab="orders" class="${adminTab === 'orders' ? 'on' : ''}">Orders</button><button data-tab="banners" class="${adminTab === 'banners' ? 'on' : ''}">Banners</button><button data-tab="reviews" class="${adminTab === 'reviews' ? 'on' : ''}">Reviews</button><button data-tab="blog" class="${adminTab === 'blog' ? 'on' : ''}">Blog</button></div>
    <div id="adminBody">লোড হচ্ছে...</div>`;
  $('#logout').onclick = async () => { await db.auth.signOut(); renderAdmin(); };
  $$('[data-tab]', el).forEach(b => (b.onclick = () => { adminTab = b.dataset.tab; renderAdmin(); }));
  if (!isAdmin) { $('#adminBody').innerHTML = '<p class="panel">এই অ্যাকাউন্টটি admin তালিকায় নেই। supabase.sql ফাইলের শেষ ধাপটি দেখুন।</p>'; return; }
  ({ orders: adminOrders, banners: adminBanners, reviews: adminReviews, blog: adminBlog }[adminTab] || adminProducts)();
}

const check = ({ error }) => { if (error) { toast(error.message); throw error; } };

/* ব্রাউজারের popup আটকে গেলেও যেন ডিলিট করা যায়: বাটনে দুইবার চাপতে হয় */
function confirmed(button) {
  if (button.dataset.sure) return true;
  button.dataset.sure = '1';
  button.textContent = 'নিশ্চিত? আবার চাপুন';
  setTimeout(() => { delete button.dataset.sure; button.textContent = 'Delete'; }, 5000);
  return false;
}

async function adminOrders() {
  const res = await db.from('orders').select('*').order('created_at', { ascending: false }).limit(200);
  check(res);
  const body = $('#adminBody');
  body.innerHTML = res.data.map(o => `<div class="panel">
      <div class="row"><b>${esc(o.order_code)}</b><small>${esc(new Date(o.created_at).toLocaleString('en-GB'))}</small></div>
      <p>${esc(o.customer_name)} · <a href="tel:${esc(o.phone)}">${esc(o.phone)}</a></p>
      <p>${esc(o.address)} (${esc(DELIVERY[o.delivery_area]?.label)})</p>
      <ul style="padding-left:20px">${o.items.map(i => `<li>${esc(i.name)} — ${esc(i.size)}, ${esc(i.color)} × ${esc(i.qty)} (${tk(i.price)})</li>`).join('')}</ul>
      <div class="row"><b>Total: ${tk(o.total)}</b>
        <select data-status="${esc(o.id)}">${STATUSES.map(s => `<option ${o.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
      <a class="link" target="_blank" rel="noopener" href="https://wa.me/88${esc(o.phone)}?text=${encodeURIComponent(reviewRequest(o.customer_name))}">WhatsApp-এ রিভিউ চান</a>
    </div>`).join('') || '<p class="panel">এখনো কোনো অর্ডার নেই।</p>';
  body.onchange = async e => {
    if (!e.target.dataset.status) return;
    check(await db.from('orders').update({ status: e.target.value }).eq('id', e.target.dataset.status));
    toast('স্ট্যাটাস আপডেট হয়েছে');
  };
}

const categoryChecks = selected => Object.entries(CATEGORIES).slice(1)
  .map(([k, v]) => `<label><input type="checkbox" name="categories" value="${k}" ${selected.includes(k) ? 'checked' : ''}>${v}</label>`).join('');

async function adminProducts() {
  products = await loadProducts();
  const body = $('#adminBody');
  body.innerHTML = `<form class="panel form" id="addForm">
      <h3>নতুন প্রোডাক্ট</h3>
      <label>নাম<input type="text" name="title" required></label>
      <label>Regular price<input type="number" name="price" min="1" required></label>
      <label>Discount price (না থাকলে খালি)<input type="number" name="sale_price" min="1"></label>
      <label>ফেব্রিক<input type="text" name="fabric" placeholder="Cotton / Lawn / Muslin"></label>
      <label>কাজের বিবরণ<textarea name="work" rows="2"></textarea></label>
      <label>রং (কমা দিয়ে)<input type="text" name="colors" placeholder="Pink, Purple" required></label>
      <b>Categories</b><div class="checks">${categoryChecks([])}</div>
      <b>Sizes</b><div class="checks">${SIZES.map(s => `<label><input type="checkbox" name="sizes" value="${s}" ${s === 'Unstitched' ? '' : 'checked'}>${s}</label>`).join('')}</div>
      <label>ছবি (একাধিক)<input type="file" name="images" accept="image/jpeg,image/png,image/webp" multiple required></label>
      <button class="btn">Add Product</button>
    </form>` + products.map(p => `<div class="panel" data-id="${esc(p.id)}">
      <div class="item" style="border:0"><img src="${esc(p.images[0])}" alt=""><div><b>${esc(p.title)}</b><div>${priceHTML(p)}</div></div></div>
      <div class="form">
        <label>Price<input type="number" data-price min="1" value="${esc(p.price)}"></label>
        <label>Discount price<input type="number" data-sale min="1" value="${esc(p.sale_price)}"></label>
      </div>
      <div class="checks" data-cats>${categoryChecks(p.categories)}</div>
      <div class="chips"><button data-act="save">Save</button><button data-act="stock">${p.in_stock ? '✅ In Stock' : '❌ Out of Stock'}</button><button data-act="delete">Delete</button></div>
    </div>`).join('');

  /* Unstitched বাছলে সাইজ "Unstitched", Ready to Wear বাছলে S–XL নিজে থেকেই বসে */
  $('#addForm').onchange = e => {
    if (e.target.name !== 'categories' || !e.target.checked || !['ready', 'unstitched'].includes(e.target.value)) return;
    const unstitched = e.target.value === 'unstitched';
    $$('[name="categories"]', e.currentTarget).forEach(c => { if (c.value === (unstitched ? 'ready' : 'unstitched')) c.checked = false; });
    $$('[name="sizes"]', e.currentTarget).forEach(c => (c.checked = (c.value === 'Unstitched') === unstitched));
  };

  $('#addForm').onsubmit = async e => {
    e.preventDefault();
    const fd = new FormData(e.target), btn = $('button.btn', e.target);
    const price = Number(fd.get('price')), sale = fd.get('sale_price') ? Number(fd.get('sale_price')) : null;
    if (!fd.getAll('sizes').length) return toast('অন্তত একটি সাইজ দিন');
    if (sale && sale >= price) return toast('Discount price অবশ্যই regular price-এর কম হতে হবে');
    btn.disabled = true; btn.textContent = 'আপলোড হচ্ছে...';
    try {
      const images = [];
      for (const file of fd.getAll('images')) {
        const path = `${crypto.randomUUID()}.${file.name.split('.').pop().toLowerCase()}`;
        check(await db.storage.from('product-images').upload(path, file));
        images.push(db.storage.from('product-images').getPublicUrl(path).data.publicUrl);
      }
      check(await db.from('products').insert({
        title: fd.get('title'), price, sale_price: sale, fabric: fd.get('fabric'), work: fd.get('work'),
        colors: list(fd.get('colors')), sizes: fd.getAll('sizes'), categories: fd.getAll('categories'), images
      }));
      toast('প্রোডাক্ট যোগ হয়েছে');
      adminProducts();
    } catch { btn.disabled = false; btn.textContent = 'Add Product'; }
  };

  body.onchange = e => {
    const box = e.target.closest('[data-cats]');
    if (!box || !e.target.checked || !['ready', 'unstitched'].includes(e.target.value)) return;
    const other = e.target.value === 'ready' ? 'unstitched' : 'ready';
    $(`input[value="${other}"]`, box).checked = false;
  };
  body.onclick = async e => {
    const act = e.target.dataset.act;
    if (!act) return;
    const panel = e.target.closest('[data-id]'), p = products.find(x => x.id === panel.dataset.id);
    const table = db.from('products');
    if (act === 'delete') {
      if (!confirmed(e.target)) return;
      check(await table.delete().eq('id', p.id));
      const files = p.images.filter(u => u.includes('/product-images/')).map(u => u.split('/product-images/')[1]);
      if (files.length) await db.storage.from('product-images').remove(files);
    } else if (act === 'stock') {
      check(await table.update({ in_stock: !p.in_stock }).eq('id', p.id));
    } else {
      const price = Number($('[data-price]', panel).value), sale = Number($('[data-sale]', panel).value) || null;
      if (price <= 0 || (sale && sale >= price)) return toast('দাম ঠিক করে দিন');
      const categories = $$('[data-cats] input:checked', panel).map(c => c.value);
      const stitched = p.sizes.filter(x => x !== 'Unstitched');
      const sizes = categories.includes('unstitched') ? ['Unstitched'] : categories.includes('ready') ? (stitched.length ? stitched : STITCHED_SIZES) : p.sizes;
      check(await table.update({ price, sale_price: sale, categories, sizes }).eq('id', p.id));
    }
    toast('সেভ হয়েছে');
    adminProducts();
  };
}

/* ---------- admin: hero banners ---------- */
const bannerFile = url => String(url).split('/hero-banners/')[1];

async function adminBanners(editId) {
  const res = await db.from('hero_banners').select('*').order('sort_order').order('created_at', { ascending: false });
  check(res);
  const rows = res.data, old = rows.find(b => b.id === editId);
  const b = old || { eyebrow: 'New Collection', headline: '', subheadline: '', cta_label: 'Shop Now', cta_link: '#products', image_url: '', is_active: true, sort_order: rows.length ? Math.min(...rows.map(x => x.sort_order)) - 1 : 0 };
  const live = rows.filter(x => x.is_active).slice(0, MAX_SLIDES);
  const body = $('#adminBody');
  const input = (name, label, extra = '') => `<label>${label}<input type="text" name="${name}" value="${esc(b[name])}" ${extra}></label>`;

  body.innerHTML = `
    <h3>Live Preview</h3>
    <div class="hero preview" id="preview"></div>
    <form class="panel form" id="bannerForm">
      <h3>${old ? 'ব্যানার এডিট' : 'নতুন ব্যানার'}</h3>
      <p>বড় লেখা ছবির মধ্যেই ডিজাইন করে দিন। ছবির মাপ: চওড়া, যেমন 1600 × 650।</p>
      ${input('subheadline', 'ছোট লেখা (যেমন Colorful Elegance Always)', 'maxlength="300"')}
      ${input('headline', 'ব্যানারের নাম (শুধু admin তালিকায় দেখাবে)', 'maxlength="120"')}
      ${input('cta_label', 'বাটনের লেখা', 'maxlength="60"')}
      ${input('cta_link', 'বাটনের লিংক / ক্যাটাগরি', 'list="ctaLinks"')}
      <datalist id="ctaLinks"><option value="#products">সব প্রোডাক্ট</option>${Object.entries(CATEGORIES).slice(1).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</datalist>
      <label>ছবি আপলোড (সর্বোচ্চ ৫ MB)<input type="file" name="file" accept="image/jpeg,image/png,image/webp"></label>
      ${input('image_url', 'অথবা ছবির URL', 'placeholder="https://..."')}
      <label>Sort order (ছোট সংখ্যা আগে)<input type="number" name="sort_order" step="1" value="${esc(b.sort_order)}"></label>
      <div class="checks"><label><input type="checkbox" name="is_active" ${b.is_active ? 'checked' : ''}>Active</label></div>
      <p class="error" id="bannerError" role="alert"></p>
      <button class="btn">${old ? 'Save Banner' : 'Add Banner'}</button>
      ${old ? '<button type="button" class="btn ghost" data-act="cancel">বাতিল</button>' : ''}
    </form>
    <div class="panel table-wrap">
      <p>দোকানে দেখাচ্ছে: <b>${live.length ? `${live.length}টি ব্যানার, ৪ সেকেন্ড পর পর বদলায়` : 'ডিফল্ট ব্যানার (কোনো active ব্যানার নেই)'}</b></p>
      <table class="table"><thead><tr><th>ছবি</th><th>নাম</th><th>ক্রম</th><th>Active</th><th></th></tr></thead><tbody>${rows.map(r => `
        <tr data-id="${esc(r.id)}">
          <td><img src="${esc(r.image_url)}" alt=""></td>
          <td>${esc(r.headline)}${live.includes(r) ? '<br><small>✅ দোকানে দেখাচ্ছে</small>' : ''}</td>
          <td>${esc(r.sort_order)}</td>
          <td><input type="checkbox" data-active aria-label="Active" ${r.is_active ? 'checked' : ''}></td>
          <td><div class="chips"><button data-act="edit">Edit</button><button data-act="delete">Delete</button></div></td>
        </tr>`).join('')}</tbody></table>
    </div>`;

  const form = $('#bannerForm');
  let localImage = '';
  const values = () => Object.fromEntries(new FormData(form));
  const preview = () => {
    const v = values();
    $('#preview').innerHTML = heroHTML({ ...v, image_url: localImage || v.image_url.trim() });
    const cta = $('#preview a');
    if (cta) { cta.removeAttribute('data-cta'); cta.onclick = e => e.preventDefault(); }
  };
  form.oninput = e => {
    if (e.target.name === 'file') {
      URL.revokeObjectURL(localImage);
      localImage = e.target.files[0] ? URL.createObjectURL(e.target.files[0]) : '';
    }
    $('#bannerError').textContent = '';
    preview();
  };
  preview();

  /* কোনো ব্যানার আর ব্যবহার না করলে আপলোড করা ছবিটা মুছে ফেলা */
  const cleanup = async (url, id) => {
    const path = bannerFile(url);
    if (path && !rows.some(r => r.id !== id && r.image_url === url)) await db.storage.from('hero-banners').remove([path]);
  };

  form.onsubmit = async e => {
    e.preventDefault();
    const v = values(), file = form.elements.file.files[0], button = $('button.btn', form);
    let url = v.image_url.trim();
    const fail = msg => { $('#bannerError').textContent = msg; button.disabled = false; button.textContent = old ? 'Save Banner' : 'Add Banner'; };
    if (!file && !/^(https:\/\/|assets\/)/.test(url)) return fail('ছবি আপলোড করুন, অথবা https:// দিয়ে শুরু URL দিন।');
    if (file && file.size > 5 * 1024 * 1024) return fail('ছবি ৫ MB-এর কম হতে হবে।');
    button.disabled = true; button.textContent = 'সেভ হচ্ছে...';
    if (file) {
      const path = `${crypto.randomUUID()}.${file.name.split('.').pop().toLowerCase()}`;
      const { error } = await db.storage.from('hero-banners').upload(path, file);
      if (error) return fail(error.message);
      url = db.storage.from('hero-banners').getPublicUrl(path).data.publicUrl;
    }
    const row = {
      headline: v.headline.trim(), subheadline: v.subheadline.trim(),
      cta_label: v.cta_label.trim(), cta_link: v.cta_link.trim() || '#products',
      image_url: url, sort_order: Math.trunc(Number(v.sort_order)) || 0, is_active: 'is_active' in v
    };
    const table = db.from('hero_banners');
    const { error } = old ? await table.update(row).eq('id', old.id) : await table.insert(row);
    if (error) return fail(error.message);
    if (old && old.image_url !== url) await cleanup(old.image_url, old.id);
    URL.revokeObjectURL(localImage);
    toast('ব্যানার সেভ হয়েছে');
    adminBanners();
  };

  body.onchange = async e => {
    if (!e.target.matches('[data-active]')) return;
    const { error } = await db.from('hero_banners').update({ is_active: e.target.checked }).eq('id', e.target.closest('[data-id]').dataset.id);
    if (error) toast(error.message); else toast('সেভ হয়েছে');
    adminBanners();
  };
  body.onclick = async e => {
    const act = e.target.dataset.act;
    if (!act) return;
    if (act === 'cancel') return adminBanners();
    const r = rows.find(x => x.id === e.target.closest('[data-id]').dataset.id);
    if (act === 'edit') { await adminBanners(r.id); body.scrollIntoView(); toast('নিচের ফর্মে এডিট করে Save Banner চাপুন'); return; }
    if (!confirmed(e.target)) return;
    const gone = await db.from('hero_banners').delete().eq('id', r.id).select();
    check(gone);
    if (!gone.data.length) return toast('ডিলিট হয়নি। Logout করে আবার লগইন করুন।');
    await cleanup(r.image_url, r.id);
    toast('ডিলিট হয়েছে');
    adminBanners();
  };
}

/* ---------- admin: reviews ---------- */
const reviewLink = () => `${location.origin}/review`;
const reviewRequest = name => `আসসালামু আলাইকুম ${name}, SIMORINA FASHION থেকে কেনাকাটার জন্য ধন্যবাদ। পণ্যটি কেমন লেগেছে? এখানে রিভিউ দিন: ${reviewLink()}`;

async function adminReviews() {
  const res = await db.from('reviews').select('*').order('created_at', { ascending: false }).limit(200);
  check(res);
  const rows = [...res.data].sort((a, b) => a.is_approved - b.is_approved);
  const body = $('#adminBody');
  body.innerHTML = `<div class="panel"><p>কাস্টমারকে এই লিংক পাঠান: <b>${esc(reviewLink())}</b></p><div class="chips"><button data-act="copy">লিংক কপি</button></div></div>` +
    (rows.map(r => `<div class="panel" data-id="${esc(r.id)}">
      <div class="row"><b>${esc(r.name)} ${r.role ? `<small>· ${esc(r.role)}</small>` : ''}</b><small>${r.is_approved ? '✅ দোকানে দেখাচ্ছে' : '⏳ অনুমোদনের অপেক্ষায়'}</small></div>
      <div class="stars">${stars(r.rating)}</div>
      <p>${esc(r.comment)}</p>
      <div class="chips"><button data-act="approve">${r.is_approved ? 'লুকান' : 'অনুমোদন দিন'}</button><button data-act="delete">Delete</button></div>
    </div>`).join('') || '<p class="panel">এখনো কোনো রিভিউ আসেনি।</p>');
  body.onchange = null;
  body.onclick = async e => {
    const act = e.target.dataset.act;
    if (!act) return;
    if (act === 'copy') {
      try { await navigator.clipboard.writeText(reviewLink()); toast('লিংক কপি হয়েছে ✓'); } catch { prompt('লিংকটি কপি করুন', reviewLink()); }
      return;
    }
    const r = rows.find(x => x.id === e.target.closest('[data-id]').dataset.id);
    if (act === 'delete') {
      if (!confirmed(e.target)) return;
      check(await db.from('reviews').delete().eq('id', r.id));
    } else check(await db.from('reviews').update({ is_approved: !r.is_approved }).eq('id', r.id));
    toast('সেভ হয়েছে');
    adminReviews();
  };
}

/* ---------- admin: blog ---------- */
async function adminBlog(editId) {
  const res = await db.from('blog_posts').select('*').order('created_at', { ascending: false });
  check(res);
  const rows = res.data, old = rows.find(x => x.id === editId);
  const b = old || { title: '', body: '', image_url: '', is_published: true };
  const body = $('#adminBody');
  body.innerHTML = `<form class="panel form" id="blogForm">
      <h3>${old ? 'ব্লগ এডিট' : 'নতুন ব্লগ'}</h3>
      <label>শিরোনাম<input type="text" name="title" maxlength="160" value="${esc(b.title)}"></label>
      <label>লেখা<textarea name="body" rows="10" maxlength="20000">${esc(b.body)}</textarea></label>
      <label>ছবি (সর্বোচ্চ ৫ MB)${old?.image_url ? ' — না বদলালে আগেরটাই থাকবে' : ''}<input type="file" name="file" accept="image/jpeg,image/png,image/webp"></label>
      <div class="checks"><label><input type="checkbox" name="is_published" ${b.is_published ? 'checked' : ''}>প্রকাশিত</label></div>
      <p class="error" id="blogError" role="alert"></p>
      <button class="btn">${old ? 'Save' : 'Publish'}</button>
      ${old ? '<button type="button" class="btn ghost" data-act="cancel">বাতিল</button>' : ''}
    </form>` + rows.map(r => `<div class="panel" data-id="${esc(r.id)}">
      <div class="row"><b>${esc(r.title)}</b><small>${r.is_published ? '✅ প্রকাশিত' : 'খসড়া'}</small></div>
      <div class="chips"><button data-act="edit">Edit</button><button data-act="delete">Delete</button></div>
    </div>`).join('');

  const form = $('#blogForm');
  const removeImage = async url => {
    const path = String(url).split('/product-images/')[1];
    if (path) await db.storage.from('product-images').remove([path]);
  };
  form.onsubmit = async e => {
    e.preventDefault();
    const fd = new FormData(form), file = form.elements.file.files[0], button = $('button.btn', form);
    const fail = msg => { $('#blogError').textContent = msg; button.disabled = false; button.textContent = old ? 'Save' : 'Publish'; };
    const row = { title: fd.get('title').trim(), body: fd.get('body').trim(), image_url: b.image_url, is_published: fd.has('is_published') };
    if (!row.title || !row.body) return fail('শিরোনাম আর লেখা দিন।');
    if (file && file.size > 5 * 1024 * 1024) return fail('ছবি ৫ MB-এর কম হতে হবে।');
    button.disabled = true; button.textContent = 'সেভ হচ্ছে...';
    if (file) {
      const path = `blog-${crypto.randomUUID()}.${file.name.split('.').pop().toLowerCase()}`;
      const { error } = await db.storage.from('product-images').upload(path, file);
      if (error) return fail(error.message);
      row.image_url = db.storage.from('product-images').getPublicUrl(path).data.publicUrl;
    }
    const table = db.from('blog_posts');
    const { error } = old ? await table.update(row).eq('id', old.id) : await table.insert(row);
    if (error) return fail(error.message);
    if (old && old.image_url !== row.image_url) await removeImage(old.image_url);
    toast('সেভ হয়েছে');
    adminBlog();
  };
  body.onchange = null;
  body.onclick = async e => {
    const act = e.target.dataset.act;
    if (!act) return;
    if (act === 'cancel') return adminBlog();
    const r = rows.find(x => x.id === e.target.closest('[data-id]').dataset.id);
    if (act === 'edit') { await adminBlog(r.id); body.scrollIntoView(); return; }
    if (!confirmed(e.target)) return;
    check(await db.from('blog_posts').delete().eq('id', r.id));
    await removeImage(r.image_url);
    toast('ডিলিট হয়েছে');
    adminBlog();
  };
}

/* ---------- mobile bottom menu ---------- */
function mobileAction(name) {
  if (name === 'cart') return openCart();
  if (name === 'search') {
    const open = $('.header').classList.toggle('searching');
    if (open) return $('#search').focus();
    view.q = $('#search').value = '';
    return renderGrid();
  }
  if (name === 'home') {
    closeAll();
    leaveProduct();
    $('.header').classList.remove('searching');
    return showCategory('all');
  }
  const policies = `<button class="link" data-policy="return">Return Policy · রিটার্ন</button><button class="link" data-policy="delivery">Delivery Policy · ডেলিভারি</button>`;
  if (name === 'menu') return openModal(`<h2>মেনু</h2><div class="sheet">${Object.entries(CATEGORIES).map(([k, v]) => `<button data-cat="${k}">${v}</button>`).join('')}</div>${policies}`);
  openModal(`<h2>অ্যাকাউন্ট ও সহায়তা</h2><p>অর্ডার করতে অ্যাকাউন্ট লাগে না। অর্ডার বা পণ্য নিয়ে প্রশ্ন থাকলে জানান।</p>
    <div class="sheet"><a href="${esc($('#waFloat').href)}" target="_blank" rel="noopener">WhatsApp-এ মেসেজ করুন</a><a href="tel:${esc(CONFIG.phone)}">কল করুন: ${esc(CONFIG.phone)}</a></div>${policies}`);
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-mob]');
  if (b) mobileAction(b.dataset.mob);
});

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-cat],[data-open],[data-close],[data-inc],[data-remove],[data-policy],[data-cta],#cartBtn,#overlay');
  if (!t) return;
  const d = t.dataset;
  if (d.cat) {
    closeAll();
    leaveProduct();
    showCategory(d.cat);
  } else if (d.open) go(`/product/${encodeURIComponent(d.open)}`);
  else if (t.id === 'cartBtn') openCart();
  else if (t.id === 'overlay' || 'close' in d) closeAll();
  else if (d.inc) {
    const i = cart[d.inc];
    i.qty = Math.min(20, Math.max(1, i.qty + Number(d.by)));
    saveCart(); renderCart();
  } else if (d.remove) { cart.splice(d.remove, 1); saveCart(); renderCart(); }
  else if (d.policy) {
    const text = d.policy === 'track' ? 'আমার অর্ডারের অবস্থা জানতে চাই। অর্ডার আইডি: ' : 'আসসালামু আলাইকুম, SIMORINA FASHION সম্পর্কে জানতে চাই।';
    const actions = ['track', 'contact'].includes(d.policy)
      ? `<div class="sheet"><a href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}" target="_blank" rel="noopener">WhatsApp-এ মেসেজ করুন</a><a href="tel:${esc(CONFIG.phone)}">কল করুন: ${esc(CONFIG.phone)}</a></div>` : '';
    openModal(`<h2>${POLICIES[d.policy][0]}</h2><p>${POLICIES[d.policy][1]}</p>${actions}`);
  }
  else if ('cta' in d) { e.preventDefault(); followLink(d.cta); }
});
document.addEventListener('keydown', e => e.key === 'Escape' && closeAll());
$('#search').oninput = e => { view.q = e.target.value; if (view.q) leaveProduct(); renderGrid(); if (view.q) $('#products').scrollIntoView(); };
document.addEventListener('click', e => {
  const arrow = e.target.closest('[data-slide]');
  if (!arrow) return;
  const row = $('.sec-row', arrow.closest('.sec'));
  row.scrollBy({ left: Number(arrow.dataset.slide) * row.clientWidth * .8, behavior: 'smooth' });
});
window.addEventListener('hashchange', () => location.reload());

/* ---------- start ---------- */
(async function init() {
  $('#year').textContent = new Date().getFullYear();
  $('#waFloat').href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent('আসসালামু আলাইকুম, SIMORINA FASHION-এর থ্রি-পিস সম্পর্কে জানতে চাই।')}`;
  $('#msgFloat').href = CONFIG.messenger || CONFIG.facebook;
  $('#fbLink').href = CONFIG.facebook;
  $('#igLink').href = CONFIG.instagram;
  $('#contactInfo').innerHTML = ['SIMORINA FASHION — লেডিস থ্রি-পিস', CONFIG.email, `Call us: ${CONFIG.phone}`, CONFIG.address].filter(Boolean).map(esc).join('<br>');
  renderTabs(); saveCart();
  db = await loadSupabase();
  if (isAdminRoute()) {
    $('#shop').hidden = true; $('#admin').hidden = false;
    return renderAdmin();
  }
  if (onProductPath() || onBlogPath()) { $('#hero').hidden = true; $('#products').hidden = onBlogPath() || !!productId(); } // লোডের সময় হোমপেজ যেন ঝলক না দেয়
  loadCommunity();
  loadHero().then(renderHero);
  products = await loadProducts();
  syncCart(); renderSections(); renderGrid();
  const old = new URLSearchParams(location.search).get('p'); // আগের ?p= লিংক
  if (old) history.replaceState(null, '', `/product/${encodeURIComponent(old)}`);
  route();
})();
