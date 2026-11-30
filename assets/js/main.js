/* Шалфей — ателье красоты. Вся логика сайта без зависимостей. */
document.documentElement.classList.add('js');

/* ================= ДАННЫЕ ================= */
const CATEGORIES = [
  {
    id: 'hair', title: 'Волосы', img: 'assets/img/hair-cut.jpg',
    tags: 'стрижки · окрашивание · AirTouch · уходы',
    note: 'Колористы с европейскими сертификатами, формула окрашивания сохраняется в вашей карточке.',
    items: [
      ['Женская стрижка', 'Консультация, мытьё, стрижка, укладка', 60, 3200],
      ['Стрижка кончиков или чёлки', 'Без укладки', 30, 1500],
      ['Укладка феном', 'Объём, локоны или гладкость', 45, 2200],
      ['Вечерняя причёска', 'Собранные волосы, коса, голливудская волна', 90, 5500, 'хит'],
      ['Окрашивание в один тон', 'Корни или вся длина', 120, 6500, null, true],
      ['AirTouch / балаяж', 'Сложное окрашивание с мягким переходом', 240, 14000, 'хит', true],
      ['Тонирование', 'Освежить цвет, убрать желтизну', 90, 4800, null, true],
      ['Кератиновое выпрямление', 'Гладкость до 4 месяцев', 180, 9000, null, true],
      ['Восстанавливающий уход K18', 'Ритуал для повреждённых волос', 45, 3500, 'новое'],
      ['Детская стрижка', 'Для детей от 3 до 12 лет', 40, 1800],
    ],
  },
  {
    id: 'nails', title: 'Ногти', img: 'assets/img/nails-3.jpg',
    tags: 'маникюр · педикюр · покрытие · дизайн',
    note: 'Инструменты — из стерилизатора и крафт-пакета, который мы вскрываем при вас.',
    items: [
      ['Маникюр без покрытия', 'Комбинированный или аппаратный', 60, 1900],
      ['Маникюр с покрытием гель-лак', 'Выравнивание, покрытие в один тон', 100, 3200, 'хит'],
      ['Укрепление ногтей гелем', 'Для тонких и ломких ногтей', 120, 3800],
      ['Наращивание ногтей', 'Любая форма и длина', 180, 5500, null, true],
      ['Французский маникюр', 'Доплата к покрытию', 20, 600],
      ['Дизайн ногтей', 'Цена за один ноготь', 10, 150, null, true],
      ['Педикюр с покрытием', 'Аппаратный, с обработкой стоп', 120, 4200],
      ['Аппаратный педикюр', 'Без покрытия', 75, 3000],
      ['SPA-уход для рук', 'Скраб, маска, парафин', 20, 900, 'новое'],
      ['Снятие покрытия', 'Без последующего маникюра', 20, 500],
    ],
  },
  {
    id: 'face', title: 'Косметология', img: 'assets/img/face-1.jpg',
    tags: 'чистки · пилинги · уходы · инъекции',
    note: 'Процедуры проводят врачи-косметологи. Консультация бесплатна при процедуре в тот же день.',
    items: [
      ['Консультация косметолога', 'Диагностика кожи и план ухода', 30, 1000],
      ['Комбинированная чистка лица', 'Ультразвук + мануальная чистка + маска', 90, 5200, 'хит'],
      ['Ультразвуковая чистка', 'Мягкое очищение без травм', 60, 3900],
      ['Пилинг PRX-T33', 'Обновление кожи без шелушения', 45, 4500, null, true],
      ['Уходовая программа «Сияние»', 'Пилинг, массаж, альгинатная маска', 75, 5800, 'хит'],
      ['Карбокситерапия', 'Неинвазивное насыщение кожи кислородом', 40, 4000],
      ['Микротоковая терапия', 'Тонус и лифтинг-эффект', 45, 3600],
      ['Буккальный массаж лица', 'Глубокая проработка мышц лица', 60, 4500],
      ['Биоревитализация', 'Препараты гиалуроновой кислоты', 40, 12000, null, true],
      ['Ботулинотерапия', 'Одна зона', 30, 7000, null, true],
    ],
  },
  {
    id: 'brows', title: 'Брови и ресницы', img: 'assets/img/hero-makeup.jpg',
    tags: 'коррекция · ламинирование · наращивание',
    note: 'Подбираем форму по пропорциям лица, а не по моде этого сезона.',
    items: [
      ['Коррекция бровей', 'Пинцет или воск', 30, 1200],
      ['Окрашивание бровей хной', 'С коррекцией формы', 45, 1800],
      ['Долговременная укладка бровей', 'Ламинирование + окрашивание', 60, 2900, 'хит'],
      ['Ламинирование ресниц', 'Изгиб, питание, окрашивание', 60, 3200, 'хит'],
      ['Окрашивание ресниц', 'Краска или хна', 20, 800],
      ['Наращивание ресниц, классика', 'Натуральный эффект', 120, 3800],
      ['Наращивание 2D–3D', 'Объём и выразительность', 150, 4500, null, true],
      ['Снятие наращенных ресниц', 'Бережный ремувер', 20, 600],
    ],
  },
  {
    id: 'makeup', title: 'Макияж', img: 'assets/img/makeup-red.jpg',
    tags: 'дневной · вечерний · свадебный · уроки',
    note: 'Стойкие профессиональные текстуры, которые хорошо выглядят и в жизни, и на фото.',
    items: [
      ['Дневной макияж', 'Лёгкий, «как будто без макияжа»', 45, 3500],
      ['Вечерний макияж', 'Акцент на глаза или губы', 60, 4800, 'хит'],
      ['Экспресс-макияж глаз', 'Стрелки или дымка', 25, 1900],
      ['Макияж + причёска', 'Полный образ к мероприятию', 120, 9500],
      ['Свадебный образ', 'С репетицией за 2 недели', 150, 12000, null, true],
      ['Урок макияжа «для себя»', 'Разбор косметички + практика', 120, 7000, 'новое'],
      ['Выезд визажиста', 'В пределах ТТК', 0, 3000, null, true],
    ],
  },
  {
    id: 'spa', title: 'SPA и массаж', img: 'assets/img/spa-stones.jpg',
    tags: 'массаж · стоун-терапия · обёртывания',
    note: 'Отдельный тихий этаж, тёплые столы и масла, которые мы смешиваем при вас.',
    items: [
      ['Классический массаж тела', 'Всё тело', 60, 4500],
      ['Лимфодренажный массаж', 'Лёгкость и уход отёков', 60, 4800],
      ['Антицеллюлитный массаж', 'Курс от 10 процедур', 60, 5000],
      ['Стоун-терапия', 'Горячие базальтовые камни', 90, 6500, 'хит'],
      ['Массаж головы и шеи', 'Снимает напряжение за 30 минут', 30, 2200],
      ['Обёртывание водорослями', 'Детокс и тонус кожи', 60, 4200],
      ['SPA-программа «Тишина»', 'Скраб + обёртывание + массаж + чай', 150, 11000, 'хит'],
    ],
  },
  {
    id: 'barber', title: 'Мужской зал', img: 'assets/img/barber-2.jpg',
    tags: 'стрижки · борода · бритьё',
    note: 'Отдельный вход, свой бар с кофе и барберы, которые понимают с полуслова.',
    items: [
      ['Мужская стрижка', 'Мытьё, стрижка, укладка', 60, 2500],
      ['Стрижка машинкой', 'Одна насадка', 30, 1500],
      ['Оформление бороды', 'Форма, контур, уход', 40, 1800],
      ['Стрижка + борода', 'Комплекс', 90, 3900, 'хит'],
      ['Королевское бритьё', 'Опасная бритва и горячие полотенца', 45, 2400],
      ['Камуфляж седины', 'Естественный результат', 30, 1800],
      ['Отец + сын', 'Две стрижки', 90, 4000],
    ],
  },
];

const TEAM = [
  { name: 'Алина Воронова', role: 'Топ-колорист', exp: '12 лет', img: 'assets/img/team-1.jpg', cat: 'hair', about: 'AirTouch, сложные блонды и мягкие переходы. Обучалась в Милане.' },
  { name: 'Дарина Оконкво', role: 'Врач-косметолог', exp: '9 лет', img: 'assets/img/team-2.jpg', cat: 'face', about: 'Пилинги, уходы и биоревитализация. Верит в регулярность, а не в чудо.' },
  { name: 'Вера Соколова', role: 'Мастер маникюра', exp: '8 лет', img: 'assets/img/team-3.jpg', cat: 'nails', about: 'Идеальные блики и сложный дизайн. Покрытие держится до 4 недель.' },
  { name: 'Илья Громов', role: 'Барбер', exp: '7 лет', img: 'assets/img/team-4.jpg', cat: 'barber', about: 'Классические мужские стрижки, бороды и королевское бритьё.' },
];

const TIMES = ['10:00', '11:30', '13:00', '14:30', '16:00', '17:30', '19:00', '20:30'];

/* ================= УТИЛИТЫ ================= */
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const rub = n => n.toLocaleString('ru-RU').replace(/ /g, ' ') + ' ₽';
const dur = m => !m ? '' : m < 60 ? `${m} мин` : (m % 60 ? `${Math.floor(m / 60)} ч ${m % 60} мин` : `${m / 60} ч`);
const minPrice = c => Math.min(...c.items.filter(i => i[3] >= 1000).map(i => i[3]));
const escapeHtml = s => s.replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ================= ШАПКА И МЕНЮ ================= */
const header = $('.header');
const burger = $('#burger');
const nav = $('#nav');
const fab = $('.fab');

function onScroll() {
  const y = window.scrollY;
  header.classList.toggle('is-scrolled', y > 20);
  const booking = $('#booking').getBoundingClientRect();
  const nearBooking = booking.top < window.innerHeight && booking.bottom > 0;
  fab.classList.toggle('is-visible', y > window.innerHeight * .8 && !nearBooking);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

function toggleMenu(open) {
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  nav.classList.toggle('is-open', open);
  header.classList.toggle('menu-open', open);
}
burger.addEventListener('click', () => toggleMenu(burger.getAttribute('aria-expanded') !== 'true'));
$$('a', nav).forEach(a => a.addEventListener('click', () => toggleMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleMenu(false); });

/* ================= СПИСОК УСЛУГ ================= */
const srvList = $('#srvList');
const preview = $('#srvPreview');
const previewImg = $('img', preview);

srvList.innerHTML = CATEGORIES.map((c, i) => `
  <li class="srv reveal" tabindex="0" role="link" data-cat="${c.id}" data-img="${c.img}" aria-label="${c.title}: открыть цены">
    <span class="srv__num">0${i + 1}</span>
    <div>
      <h3 class="srv__title">${c.title}</h3>
      <p class="srv__tags">${c.tags}</p>
    </div>
    <span class="srv__price">от ${rub(minPrice(c))}</span>
    <span class="srv__arrow" aria-hidden="true">→</span>
    <figure class="srv__thumb"><img src="${c.img}" alt="" loading="lazy"></figure>
  </li>`).join('');

$$('.srv').forEach(row => {
  const go = () => { selectCategory(row.dataset.cat); $('#prices').scrollIntoView({ behavior: 'smooth' }); };
  row.addEventListener('click', go);
  row.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  if (finePointer) {
    row.addEventListener('mouseenter', () => { previewImg.src = row.dataset.img; preview.classList.add('is-visible'); });
    row.addEventListener('mouseleave', () => preview.classList.remove('is-visible'));
  }
});

if (finePointer) {
  let px = 0, py = 0, cx = 0, cy = 0;
  srvList.addEventListener('mousemove', e => { px = e.clientX; py = e.clientY; });
  (function follow() {
    cx += (px - cx) * .14; cy += (py - cy) * .14;
    preview.style.left = cx + 'px'; preview.style.top = cy + 'px';
    requestAnimationFrame(follow);
  })();
}

/* ================= ПРАЙС ================= */
const tabs = $('#priceTabs');
const list = $('#priceList');
const note = $('#priceNote');
const priceImg = $('#priceImg');
const search = $('#priceSearch');
let currentCat = CATEGORIES[0].id;

tabs.innerHTML = CATEGORIES.map(c =>
  `<button class="chip" role="tab" id="tab-${c.id}" data-cat="${c.id}" aria-selected="false">${c.title}</button>`).join('');

function itemHtml(it, catTitle) {
  const [name, desc, time, price, tag, from] = it;
  return `<li class="price-item">
    <div class="price-item__name"><span>${name}</span>${tag ? `<span class="price-item__tag">${tag}</span>` : ''}</div>
    <div class="price-item__desc">${catTitle ? `<span class="price-item__cat">${catTitle} · </span>` : ''}${desc}</div>
    <div class="price-item__price">${from ? 'от ' : ''}${rub(price)}${time ? `<small>${dur(time)}</small>` : ''}</div>
  </li>`;
}

function selectCategory(id) {
  currentCat = id;
  search.value = '';
  const c = CATEGORIES.find(x => x.id === id);
  $$('.chip', tabs).forEach(b => {
    const on = b.dataset.cat === id;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-selected', on);
  });
  list.setAttribute('aria-labelledby', 'tab-' + id);
  note.textContent = c.note;
  list.innerHTML = c.items.map(it => itemHtml(it)).join('');
  $$('.price-item', list).forEach((el, i) => el.style.animationDelay = i * 30 + 'ms');
  if (!priceImg.src.endsWith(c.img)) {
    priceImg.classList.add('is-fading');
    setTimeout(() => { priceImg.src = c.img; priceImg.alt = c.title; }, 200);
    priceImg.onload = () => priceImg.classList.remove('is-fading');
  }
}
tabs.addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) selectCategory(b.dataset.cat); });
selectCategory(currentCat);

search.addEventListener('input', () => {
  const q = search.value.trim().toLowerCase();
  if (!q) { selectCategory(currentCat); return; }
  $$('.chip', tabs).forEach(b => b.classList.remove('is-active'));
  const found = [];
  CATEGORIES.forEach(c => c.items.forEach(it => {
    if ((it[0] + ' ' + it[1]).toLowerCase().includes(q)) found.push(itemHtml(it, c.title));
  }));
  note.textContent = found.length ? `Найдено процедур: ${found.length}` : '';
  const re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
  list.innerHTML = found.length
    ? found.join('').replace(/(<div class="price-item__name"><span>)([^<]+)/g, (m, a, b) => a + b.replace(re, '<mark>$1</mark>'))
    : `<li class="price-empty">Ничего не нашлось по запросу «${escapeHtml(search.value)}». Позвоните нам — подскажем.</li>`;
});

/* ================= ГАЛЕРЕЯ И ЛАЙТБОКС ================= */
const gItems = $$('.g-item');
$('#worksFilters').addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  $$('#worksFilters .chip').forEach(x => x.classList.toggle('is-active', x === b));
  gItems.forEach(it => it.classList.toggle('is-hidden', b.dataset.filter !== 'all' && it.dataset.cat !== b.dataset.filter));
});

const lb = $('#lightbox');
const lbImg = $('img', lb);
const lbCap = $('figcaption', lb);
let lbIndex = 0;
let lastFocus = null;
const visibleItems = () => gItems.filter(i => !i.classList.contains('is-hidden'));

function openLb(i) {
  const items = visibleItems();
  lbIndex = (i + items.length) % items.length;
  const img = $('img', items[lbIndex]);
  lbImg.src = img.src; lbImg.alt = img.alt;
  lbCap.textContent = $('span', items[lbIndex]).textContent;
  if (lb.hidden) { lastFocus = document.activeElement; lb.hidden = false; document.body.style.overflow = 'hidden'; $('.lightbox__close', lb).focus(); }
}
function closeLb() { lb.hidden = true; document.body.style.overflow = ''; lastFocus && lastFocus.focus(); }
gItems.forEach(it => it.addEventListener('click', () => openLb(visibleItems().indexOf(it))));
$('.lightbox__close', lb).addEventListener('click', closeLb);
$('.lightbox__nav--prev', lb).addEventListener('click', () => openLb(lbIndex - 1));
$('.lightbox__nav--next', lb).addEventListener('click', () => openLb(lbIndex + 1));
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
document.addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowLeft') openLb(lbIndex - 1);
  if (e.key === 'ArrowRight') openLb(lbIndex + 1);
});
let touchX = null;
lb.addEventListener('touchstart', e => touchX = e.touches[0].clientX, { passive: true });
lb.addEventListener('touchend', e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) openLb(lbIndex + (dx < 0 ? 1 : -1));
  touchX = null;
});

/* ================= МАСТЕРА ================= */
$('#teamGrid').innerHTML = TEAM.map(m => `
  <article class="master reveal">
    <figure class="master__photo arch"><img src="${m.img}" alt="${m.name}, ${m.role.toLowerCase()}" loading="lazy"><span class="master__exp">${m.exp}</span></figure>
    <p class="master__role">${m.role}</p>
    <h3 class="master__name">${m.name}</h3>
    <p class="master__about">${m.about}</p>
    <button class="link-arrow" data-master="${m.name}" data-cat="${m.cat}">Записаться к мастеру <span>→</span></button>
  </article>`).join('');

/* ================= ОТЗЫВЫ ================= */
const track = $('#reviewsTrack');
const step = () => $('.review', track).offsetWidth + 24;
$('#revPrev').addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
$('#revNext').addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));

/* ================= ФОРМА ЗАПИСИ ================= */
const form = $('#bookingForm');
const serviceSel = $('#serviceSelect');
const masterSel = $('#masterSelect');
const dateInput = $('#dateInput');
const timesBox = $('#times');
let chosenTime = TIMES[2];

serviceSel.innerHTML += CATEGORIES.map(c =>
  `<optgroup label="${c.title}">${c.items.map(it => `<option value="${it[0]}">${it[0]} — ${it[5] ? 'от ' : ''}${rub(it[3])}</option>`).join('')}</optgroup>`).join('');
masterSel.innerHTML += TEAM.map(m => `<option value="${m.name}">${m.name} · ${m.role}</option>`).join('');

const today = new Date();
const iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
dateInput.min = iso(today);
const tomorrow = new Date(today); tomorrow.setDate(today.getDate() + 1);
dateInput.value = iso(tomorrow);

timesBox.innerHTML = TIMES.map(t => `<button type="button" class="chip${t === chosenTime ? ' is-active' : ''}" data-time="${t}">${t}</button>`).join('');
timesBox.addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  chosenTime = b.dataset.time;
  $$('.chip', timesBox).forEach(x => x.classList.toggle('is-active', x === b));
});

// Маска телефона +7 (XXX) XXX-XX-XX
const phone = form.phone;
phone.addEventListener('input', () => {
  // убираем префикс «+7», где бы ни оказался курсор
  let d = phone.value.replace('+7', '').replace(/\D/g, '');
  if (d.length > 10 && (d[0] === '8' || d[0] === '7')) d = d.slice(1);
  d = d.slice(0, 10);
  let out = '+7';
  if (d.length) out += ' (' + d.slice(0, 3);
  if (d.length >= 3) out += ')';
  if (d.length > 3) out += ' ' + d.slice(3, 6);
  if (d.length > 6) out += '-' + d.slice(6, 8);
  if (d.length > 8) out += '-' + d.slice(8, 10);
  phone.value = out;
});
phone.addEventListener('focus', () => {
  if (phone.value) return;
  phone.value = '+7 (';
  requestAnimationFrame(() => phone.setSelectionRange(phone.value.length, phone.value.length));
});

// Кнопки «Записаться к мастеру» и акции подставляют данные в форму
document.addEventListener('click', e => {
  const m = e.target.closest('[data-master]');
  const o = e.target.closest('[data-offer]');
  if (m) {
    masterSel.value = m.dataset.master;
    const cat = CATEGORIES.find(c => c.id === m.dataset.cat);
    if (cat) serviceSel.value = cat.items[0][0];
    $('#booking').scrollIntoView({ behavior: 'smooth' });
  }
  if (o) $('#commentInput').value = 'Акция: ' + o.dataset.offer;
});

function validate() {
  let ok = true;
  const checks = [
    [form.name, v => v.trim().length >= 2],
    [phone, v => v.replace(/\D/g, '').length === 11],
    [serviceSel, v => !!v],
    [dateInput, v => !!v && v >= dateInput.min],
  ];
  checks.forEach(([el, fn]) => {
    const valid = fn(el.value);
    el.closest('.field').classList.toggle('is-invalid', !valid);
    if (!valid && ok) { el.focus(); ok = false; }
  });
  if (!form.agree.checked) ok = false;
  return ok;
}
$$('input, select', form).forEach(el => el.addEventListener('input', () => el.closest('.field')?.classList.remove('is-invalid')));

const modal = $('#successModal');
form.addEventListener('submit', e => {
  e.preventDefault();
  if (!validate()) return;
  const date = new Date(dateInput.value + 'T00:00').toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', weekday: 'long' });
  $('#successName').textContent = form.name.value.trim();
  $('#successText').textContent = `Записали вас на «${serviceSel.value}» — ${date}, ${chosenTime}. Администратор перезвонит на ${phone.value} в течение 15 минут.`;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  $('#successClose').focus();
});
function closeModal() { modal.hidden = true; document.body.style.overflow = ''; form.reset(); dateInput.value = iso(tomorrow); form.agree.checked = true; }
$('#successClose').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

/* ================= ПОЯВЛЕНИЕ ПРИ ПРОКРУТКЕ ================= */
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
}), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
$$('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (el.closest('.hero') ? i * 90 : 0) + 'ms';
  io.observe(el);
});
