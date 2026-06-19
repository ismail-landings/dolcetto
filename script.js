/* ══════════════════════════════════════════════
   Dolcetto — interactions (shared: index + catalog)
   Клубника в шоколаде · подарочные наборы · Астана
   ══════════════════════════════════════════════ */
'use strict';

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isFinePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

const WHATSAPP = '77071043757'; // wa.me number (primary order channel)

/* ─────────── PRODUCTS DATA ─────────── */
/* price может иметь префикс "от" → from:true */
const PRODUCTS = [
  // 🍓 Клубника в шоколаде (наборы S / M / L)
  { cat:'strawberry', name:'Набор «Малыш» · S', price:6000, from:true, emoji:'🍓', img:'1464195244916-405fa0a82545', desc:'7 крупных ягод в бельгийском шоколаде — милый комплимент.', badges:['hit'] },
  { cat:'strawberry', name:'Набор «Классик» · M', price:9000, from:true, emoji:'🍓', img:'1587049352846-4a222e784d38', desc:'15 ягод в тёмном, молочном и белом шоколаде.', badges:['hit'] },
  { cat:'strawberry', name:'Набор «Гранд» · L', price:14000, from:true, emoji:'🍓', img:'1601004890684-d8cbf643f5f2', desc:'25 ягод-ассорти с золотым декором и посыпкой.' },
  { cat:'strawberry', name:'Набор «Премиум» · XL', price:18000, from:true, emoji:'🍓', img:'1542444592-9a9f51c97640', desc:'40 ягод премиум-класса, ручная роспись, золото.', badges:['new'] },
  { cat:'strawberry', name:'Клубника в тёмном шоколаде', price:7500, from:true, emoji:'🍫', img:'1606312619070-d48b4c652a52', desc:'Для любителей горького — 70% какао, насыщенный вкус.' },
  { cat:'strawberry', name:'Клубника «Золото»', price:11000, from:true, emoji:'✨', img:'1571506165871-ee72a35bc9d9', desc:'Ягоды в шоколаде с пищевым сусальным золотом.', badges:['hit'] },

  // 🎁 Подарочные наборы
  { cat:'gift', name:'Набор «Люблю»', price:12000, from:true, emoji:'❤️', img:'1518621736915-f3b1c41bfd00', desc:'Клубника-сердечки, открытка и атласная лента.', badges:['hit'] },
  { cat:'gift', name:'Набор «Мечта»', price:15000, from:true, emoji:'🎁', img:'1549007994-cb92caebd54b', desc:'Клубника, конфеты ручной работы и мини-букет.' },
  { cat:'gift', name:'Набор «Поздравляю»', price:13000, from:true, emoji:'🎉', img:'1607344645866-009c320b63e0', desc:'Праздничный бокс с тематическим декором и шарами.', badges:['new'] },
  { cat:'gift', name:'Набор «Маме»', price:14000, from:true, emoji:'💐', img:'1563729784474-d77dbb933a9e', desc:'Нежные пастельные тона, цветы и тёплая открытка.' },
  { cat:'gift', name:'Корпоративный набор', price:16000, from:true, emoji:'🏢', img:'1513885535751-8b9238bd345a', desc:'Брендирование логотипом, фирменная упаковка.' },

  // 📦 Боксы (клубника + макаронс / цветы)
  { cat:'box', name:'Бокс «Клубника + макаронс»', price:13000, from:true, emoji:'🍓', img:'1569864358642-9d1684040f43', desc:'Ягоды в шоколаде и 6 французских макаронс.', badges:['hit'] },
  { cat:'box', name:'Бокс «Клубника + цветы»', price:17000, from:true, emoji:'🌹', img:'1518709268805-4e9042af2176', desc:'Клубника в шоколаде и свежий букет роз.', badges:['hit'] },
  { cat:'box', name:'Бокс «Романтика»', price:21000, from:true, emoji:'💝', img:'1535713875002-d1d0cf377fde', desc:'Ягоды, макаронс, цветы и свеча — всё для свидания.', badges:['new'] },
  { cat:'box', name:'Бокс «Sweet XL»', price:25000, from:true, emoji:'📦', img:'1488477181946-6428a0291777', desc:'Большой бокс: клубника, конфеты, макаронс, букет.' },
  { cat:'box', name:'Бокс «Утро невесты»', price:19000, from:true, emoji:'👰', img:'1519225421980-715cb0215aed', desc:'Лёгкий бокс для сборов: ягоды и пирожные.' },

  // 🍫 Шоколад / конфеты
  { cat:'choco', name:'Клубника в шоколаде поштучно', price:700, from:true, emoji:'🍓', img:'1505252585461-04db1eb84625', desc:'Соберите свой набор — цена за одну ягоду.' },
  { cat:'choco', name:'Конфеты ручной работы (6 шт)', price:5000, from:true, emoji:'🍬', img:'1548907040-4baa42d10919', desc:'Авторские пралине с разными начинками.', badges:['hit'] },
  { cat:'choco', name:'Шоколадная плитка ручной работы', price:3500, from:true, emoji:'🍫', img:'1511381939415-e44015466834', desc:'Бельгийский шоколад с орехами и ягодами.' },
  { cat:'choco', name:'Клубничные трюфели (9 шт)', price:6500, from:true, emoji:'🍓', img:'1481391319762-47dff72954d9', desc:'Нежные трюфели со вкусом свежей клубники.', badges:['new'] },
  { cat:'choco', name:'Шоколадная клубника-фондю', price:8000, from:true, emoji:'🍫', img:'1610450949065-1f2841536c88', desc:'Набор для фондю: ягоды и тёплый шоколад.' },

  // 🎀 Дополнения (открытки, шары)
  { cat:'extra', name:'Открытка ручной работы', price:1000, from:true, emoji:'💌', img:'1607344645866-009c320b63e0', desc:'Авторская открытка с вашим пожеланием.' },
  { cat:'extra', name:'Связка шаров', price:3500, from:true, emoji:'🎈', img:'1530103862676-de8c9debad1d', desc:'Гелиевые шары в тон набору — 5 штук.' },
  { cat:'extra', name:'Букет роз 11 шт', price:9000, from:true, emoji:'🌹', img:'1561181286-d3fee7d55364', desc:'Свежие розы к набору клубники.', badges:['hit'] },
  { cat:'extra', name:'Топпер «С праздником»', price:1500, from:true, emoji:'🏷️', img:'1513151233558-d860c5398176', desc:'Праздничный топпер для оформления бокса.' },
  { cat:'extra', name:'Подарочная упаковка premium', price:2500, from:true, emoji:'🎀', img:'1549465220-1a8b9238cd48', desc:'Шляпная коробка, лента и крафт-бумага.' },

  // 🌸 Сезонное
  { cat:'season', name:'Набор «8 марта»', price:13000, from:true, emoji:'🌷', img:'1520763185298-1b434c919102', desc:'Весенний набор с тюльпанами и клубникой.', badges:['new'] },
  { cat:'season', name:'Набор «14 февраля»', price:14000, from:true, emoji:'💘', img:'1518621736915-f3b1c41bfd00', desc:'Клубника-сердечки ко Дню всех влюблённых.', badges:['hit'] },
  { cat:'season', name:'Новогодний бокс', price:16000, from:true, emoji:'🎄', img:'1543589077-47d81606c1bf', desc:'Праздничный декор, клубника и пряники.' },
  { cat:'season', name:'Набор «Выпускной»', price:12000, from:true, emoji:'🎓', img:'1464347744102-11db6282f854', desc:'Сладкий комплимент для самого важного дня.' },
  { cat:'season', name:'Набор «Halloween»', price:11000, from:true, emoji:'🎃', img:'1509440159596-0249088772ff', desc:'Тематический декор для самого тёмного праздника.' },
];

const CATEGORIES = [
  { id:'all',        label:'Всё',                  emoji:'✦' },
  { id:'strawberry', label:'Клубника в шоколаде',  emoji:'🍓' },
  { id:'gift',       label:'Подарочные наборы',    emoji:'🎁' },
  { id:'box',        label:'Боксы',                emoji:'📦' },
  { id:'choco',      label:'Шоколад / конфеты',    emoji:'🍫' },
  { id:'extra',      label:'Дополнения',           emoji:'🎀' },
  { id:'season',     label:'Сезонное',             emoji:'🌸' },
];

const BADGE_META = {
  hit: { cls:'chip--hit', text:'хит' },
  new: { cls:'chip--new', text:'новинка' },
};

const imgURL = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=520&q=70`;
function priceFmt(item){
  const p = item.price.toLocaleString('ru-RU') + ' ₸';
  return item.from ? 'от ' + p : p;
}
function waLink(name){
  const text = encodeURIComponent(`Здравствуйте! Хочу заказать: ${name}. Подскажите, пожалуйста, по наличию и доставке 🍓`);
  return `https://wa.me/${WHATSAPP}?text=${text}`;
}

function cardHTML(item, i){
  const badges = (item.badges || [])
    .map(b => `<span class="chip ${BADGE_META[b].cls}">${BADGE_META[b].text}</span>`).join('');
  const delay = Math.min(i * 0.04, 0.5);
  return `
    <article class="mcard" style="animation-delay:${delay}s">
      <div class="mcard__photo">
        <span class="mcard__ph-fallback" aria-hidden="true">${item.emoji}</span>
        ${item.img ? `<img src="${imgURL(item.img)}" alt="${item.name}" loading="lazy" onerror="this.remove()">` : ''}
        ${badges ? `<div class="mcard__badges">${badges}</div>` : ''}
        <span class="mcard__price">${priceFmt(item)}</span>
      </div>
      <div class="mcard__info">
        <h3 class="mcard__name">${item.name}</h3>
        <p class="mcard__desc">${item.desc}</p>
        <a class="mcard__order" href="${waLink(item.name)}" target="_blank" rel="noopener"
           aria-label="Заказать «${item.name}» в WhatsApp">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.8 4.9-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-2.9.8.8-2.8-.2-.3a8.2 8.2 0 1 1 7 4zm4.5-6.1c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.7.9c-.2.2-.3.2-.5.1a6.7 6.7 0 0 1-2-1.2 7.4 7.4 0 0 1-1.4-1.7c-.1-.2 0-.4.1-.5l.4-.5c.1-.1.1-.2.2-.4 0-.1 0-.3-.1-.4l-.7-1.7c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.6 2.6 0 0 0-.8 2c0 1.2.8 2.3 1 2.5.1.1 1.7 2.6 4.1 3.6 1.5.6 2 .7 2.7.6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1 0-.1-.2-.2-.4-.3z"/></svg>
          Заказать
        </a>
      </div>
    </article>`;
}

/* ─────────── FULL CATALOG (catalog.html) ─────────── */
const grid   = document.getElementById('menuGrid');
const tabsEl = document.getElementById('menuTabs');
const search = document.getElementById('menuSearch');
const empty  = document.getElementById('menuEmpty');

if(grid && tabsEl && search){
  let activeCat = 'all';

  tabsEl.innerHTML = CATEGORIES.map(c =>
    `<button class="menu__tab${c.id==='all'?' active':''}" role="tab" data-cat="${c.id}">
       <span aria-hidden="true">${c.emoji}</span> ${c.label}
     </button>`
  ).join('');

  function renderMenu(){
    const q = search.value.trim().toLowerCase();
    const list = PRODUCTS.filter(it => {
      const okCat = activeCat === 'all' || it.cat === activeCat;
      const okQ   = !q || it.name.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q);
      return okCat && okQ;
    });
    grid.innerHTML = list.map(cardHTML).join('');
    if(empty) empty.hidden = list.length > 0;
  }
  renderMenu();

  tabsEl.addEventListener('click', e => {
    const btn = e.target.closest('.menu__tab');
    if(!btn) return;
    activeCat = btn.dataset.cat;
    tabsEl.querySelectorAll('.menu__tab').forEach(t => t.classList.toggle('active', t === btn));
    renderMenu();
  });

  let searchTimer;
  search.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(renderMenu, 120);
  });
}

/* ─────────── CATALOG TEASER (index.html) ─────────── */
const teaser = document.getElementById('menuTeaser');
if(teaser){
  const featured = PRODUCTS.filter(it => (it.badges || []).includes('hit')).slice(0, 6);
  teaser.innerHTML = featured.map(cardHTML).join('');
}

/* ─────────── PRELOADER ─────────── */
window.addEventListener('load', () => {
  document.getElementById('preloader')?.classList.add('done');
});
setTimeout(() => document.getElementById('preloader')?.classList.add('done'), 3000);

/* ─────────── REVEAL ON SCROLL ─────────── */
const io = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }
  });
}, { threshold:0.12, rootMargin:'0px 0px -7% 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

/* ─────────── ANIMATED COUNTERS ─────────── */
function animateCount(el){
  const target   = parseFloat(el.dataset.count);
  const decimals = parseInt(el.dataset.decimals || '0', 10);
  const suffix   = el.dataset.suffix || '';
  const prefix   = el.dataset.prefix || '';
  const fmt = v => prefix + (decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString('ru-RU')) + suffix;
  if(reduceMotion){ el.textContent = fmt(target); return; }
  const dur = 1600, t0 = performance.now();
  function step(now){
    const p = Math.min((now - t0) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = fmt(target * eased);
    if(p < 1) requestAnimationFrame(step);
    else el.textContent = fmt(target);
  }
  requestAnimationFrame(step);
}
const countIO = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if(en.isIntersecting){ animateCount(en.target); countIO.unobserve(en.target); }
  });
}, { threshold:0.5 });
document.querySelectorAll('.stat__num').forEach(el => countIO.observe(el));

/* ─────────── HEADER + SCROLL SPY ─────────── */
const header = document.getElementById('header');
const navLinks = [...document.querySelectorAll('.nav__link')];
const sections = navLinks.map(l => {
  const href = l.getAttribute('href');
  return href && href.startsWith('#') ? document.querySelector(href) : null;
}).filter(Boolean);
const totop = document.getElementById('totop');

function onScroll(){
  const y = window.scrollY;
  if(header) header.classList.toggle('scrolled', y > 20);
  if(totop) totop.classList.toggle('show', y > 700);

  if(sections.length){
    let current = sections[0];
    for(const s of sections){ if(s.offsetTop - 130 <= y) current = s; }
    navLinks.forEach(l => l.classList.toggle('active', current && l.getAttribute('href') === '#' + current.id));
  }
}
window.addEventListener('scroll', onScroll, { passive:true });
onScroll();

if(totop) totop.addEventListener('click', () => window.scrollTo({ top:0, behavior:reduceMotion?'auto':'smooth' }));

/* ─────────── MOBILE NAV ─────────── */
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
if(burger && nav){
  const closeNav = () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded','false'); document.body.style.overflow=''; };
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  nav.addEventListener('click', e => { if(e.target.closest('.nav__link')) closeNav(); });
}

/* ─────────── HERO PARALLAX (blobs) ─────────── */
const blobs = document.querySelectorAll('.hero .blob');
if(blobs.length && !reduceMotion){
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    blobs.forEach((b, i) => { b.style.transform = `translateY(${y * (0.06 + i*0.04)}px)`; });
  }, { passive:true });
}

/* ─────────── POINTER SPOTLIGHT (cards) ─────────── */
if(isFinePointer && !reduceMotion){
  document.querySelectorAll('[data-spotlight]').forEach(group => {
    group.addEventListener('pointermove', e => {
      const card = e.target.closest('.feature,.mcard,.review,.step');
      if(!card || !group.contains(card)) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}

/* ─────────── MAGNETIC BUTTONS ─────────── */
if(isFinePointer && !reduceMotion){
  document.querySelectorAll('[data-magnetic]').forEach(btn => {
    const strength = 0.32;
    btn.addEventListener('pointermove', e => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width/2) * strength;
      const y = (e.clientY - r.top - r.height/2) * strength;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
  });
}

/* ─────────── HERO CARD TILT ─────────── */
const tiltCard = document.querySelector('[data-tilt]');
if(tiltCard && isFinePointer && !reduceMotion){
  const wrap = tiltCard.parentElement;
  wrap.addEventListener('pointermove', e => {
    const r = tiltCard.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    tiltCard.style.transform = `rotateY(${px * 12}deg) rotateX(${-py * 12}deg)`;
  });
  wrap.addEventListener('pointerleave', () => { tiltCard.style.transform = ''; });
}

/* ─────────── IMAGE FALLBACK (offline-safe) ─────────── */
const heroImg = document.querySelector('.herocard__media img');
if(heroImg) heroImg.addEventListener('error', () => heroImg.remove());

document.querySelectorAll('.gallery__item img').forEach(img => {
  img.addEventListener('error', () => {
    const fig = img.closest('.gallery__item');
    img.remove();
    const cap = fig.querySelector('figcaption');
    if(cap){ cap.style.opacity = 1; cap.style.transform = 'none'; }
  });
});

/* ─────────── YEAR ─────────── */
const yearEl = document.getElementById('year');
if(yearEl) yearEl.textContent = new Date().getFullYear();
