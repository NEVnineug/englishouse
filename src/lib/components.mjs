import { readFileSync } from 'node:fs';
import { S, esc, u, asset, icon, arrow, img, roofSvg, leadAttrs, ctaBtn, leadForm, fixLinks, uid } from './core.mjs';
import { SITE, STATS, PRICES, DISCOUNTS, NAV, BLOG } from '../data/site.mjs';

export const TEACHERS = JSON.parse(readFileSync(new URL('../data/teachers.json', import.meta.url)));
export const FAQ = JSON.parse(readFileSync(new URL('../data/faq.json', import.meta.url)));

export const sectionHead = ({ eyebrow = '', title, lead = '', center = false, split = false, tag = 'h2', flush = false }) =>
  `<div class="section-head${center ? ' section-head--center' : ''}${split ? ' section-head--split' : ''} rv"${flush ? ' style="margin-bottom:0"' : ''}><div class="stack" style="--stack:1rem">${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}<${tag} class="h2">${title}</${tag}></div>${lead ? `<p class="lead">${lead}</p>` : ''}</div>`;

export const crumbs = (items) => `<nav aria-label="Навігаційний ланцюжок"><ol class="crumbs"><li><a href="${u('')}">Головна</a></li>${items.map(([h, l], i) => (i === items.length - 1 ? `<li aria-current="page">${l}</li>` : `<li><a href="${u(h)}">${l}</a></li>`)).join('')}</ol></nav>`;
export const crumbSchema = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['', 'Головна'], ...items].map(([h, l], i) => ({ '@type': 'ListItem', position: i + 1, name: l, item: SITE.url + '/' + h })) });

// ---------- Inner page hero ----------
export function pageHero({ crumbs: cr = [], eyebrow = '', title, lead = '', bullets = [], facts = [], price = '', image = '', imageAlt = '', who = '', ctx = '', type = 'hero', secondary = null, card = false, after = '', ctaLabel = 'Записатися на безкоштовний урок', ctaTitle = '' }) {
  return `<section class="phero">
  ${roofSvg('phero__roof', 5)}
  <div class="container">
    ${cr.length ? crumbs(cr) : ''}
    <div class="phero__grid">
      <div class="phero__copy">
        ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
        <h1 class="h1">${title}</h1>
        ${lead ? `<p class="lead">${lead}</p>` : ''}
        ${bullets.length ? `<ul class="checks">${bullets.map((b) => `<li>${b}</li>`).join('')}</ul>` : ''}
        <div class="actions mt-1">${ctaBtn(ctaLabel, { who, ctx, type, title: ctaTitle }, 'btn btn--primary btn--lg')}${secondary ? `<a class="btn btn--ghost btn--lg" href="${secondary.href}">${secondary.label}</a>` : ''}</div>
        ${price ? `<p class="from-price">Від <b>${price}</b> за заняття</p>` : ''}
        ${facts.length ? `<ul class="facts">${facts.map(([ic, t]) => `<li>${icon(ic)}${t}</li>`).join('')}</ul>` : ''}
        ${after}
      </div>
      ${image ? `<div class="phero__visual${card ? ' phero__visual--card' : ''}">${img(image, imageAlt, { eager: true })}</div>` : ''}
    </div>
  </div>
</section>`;
}

// ---------- Pricing ----------
export function priceCard(p, ctxLabel, who) {
  const ctx = `${p.name} · ${ctxLabel} · ${p.price} $`;
  return `<article class="price${p.pop ? ' price--pop' : ''}">
    ${p.pop ? '<span class="price__badge">Найпопулярніше</span>' : ''}
    <div><h3 class="price__name">${p.name}</h3><p class="price__sub">${p.sub}</p></div>
    <p class="price__amount"><b>${p.price} $</b><span>за заняття</span></p>
    <div class="price__facts"><div>${icon(p.kind === 'group' ? 'users' : 'user')}${p.people}</div><div>${icon('clock')}${p.dur}</div></div>
    <button type="button" class="btn ${p.pop ? 'btn--primary' : 'btn--ghost'}" ${leadAttrs({ who, ctx, type: 'price', title: ctx })}>Обрати та записатися</button>
  </article>`;
}
export function priceBlock(key) {
  const g = PRICES[key];
  return `<div class="prices">${g.plans.map((p) => priceCard(p, g.label, g.who)).join('')}</div>`;
}
export function priceTabs(keys = ['adults', 'school', 'kids', 'exams', 'speakA', 'speakK'], { active = keys[0] } = {}) {
  const id = uid('pt');
  return `<div class="js-tabs"><div class="tabs tabs--scroll" role="tablist" aria-label="Для кого">${keys.map((k) => `<button class="tab" role="tab" type="button" id="${id}-t-${k}" aria-controls="${id}-p-${k}" aria-selected="${k === active}" tabindex="${k === active ? 0 : -1}">${PRICES[k].short || PRICES[k].label}</button>`).join('')}</div>
  ${keys.map((k) => `<div class="tabpanel mt-3" role="tabpanel" id="${id}-p-${k}" aria-labelledby="${id}-t-${k}"${k === active ? '' : ' hidden'}>${priceBlock(k)}</div>`).join('')}</div>
  <p class="price-note">${icon('info')}<span>Ціна за одне заняття вже з урахуванням знижки 10%. Оплата пакетами від 5 занять — карткою, Google Pay або Apple Pay. Повний прайс — на сторінці <a class="link" href="${u('price/')}">Ціни</a>.</span></p>`;
}
export function discountLadder() {
  return `<div class="ladder">${DISCOUNTS.map((d) => `<div class="ladder__step rv"><b>−${d.pct}</b><span>${d.text}</span></div>`).join('')}</div>`;
}

export function discountCard({ note = 'Знижки не сумуються з акціями. Сімейна знижка 5% — для другого члена родини.' } = {}) {
  return `<aside class="disc-card rv"><p class="eyebrow">Discounts</p><h3 class="h3">Більший пакет — нижча ціна</h3><ul class="disc-list">${DISCOUNTS.map((d) => `<li><b>−${d.pct}</b><span>${d.text}</span></li>`).join('')}</ul><p class="small muted">${note}</p></aside>`;
}

// ---------- Stage tabs (process) ----------
export function stagesTabs(items, { label = 'Етапи навчання' } = {}) {
  const id = uid('st');
  return `<div class="js-tabs stages">
    <div class="tabs stages__tabs${items.length % 2 ? ' stages__tabs--odd' : ''}" role="tablist" aria-label="${esc(label)}">${items.map(([t], i) => `<button class="tab" role="tab" type="button" id="${id}-t${i}" aria-controls="${id}-p${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><span class="stages__n">0${i + 1}</span>${esc(t)}</button>`).join('')}</div>
    ${items.map(([t, html], i) => `<div class="tabpanel stages__panel" role="tabpanel" id="${id}-p${i}" aria-labelledby="${id}-t${i}"${i === 0 ? '' : ' hidden'}><h3 class="h3">${esc(t)}</h3>${html}</div>`).join('')}
  </div>`;
}

// ---------- Teachers ----------
export function teacherCard(t, { lazy = true } = {}) {
  return `<button type="button" class="tcard" data-teacher="${t.slug}" aria-label="${esc(t.name)}: детальніше про викладача">
    <span class="tcard__photo"><img src="${asset('img/teachers/' + t.photo)}" alt="${esc(t.name)}, викладач англійської EnglisHouse" width="245" height="245"${lazy ? ' loading="lazy"' : ''} decoding="async"><span class="badge-level tcard__lvl">${t.level}</span></span>
    <span class="tcard__body"><span class="tcard__name">${esc(t.name)}${t.since ? `<small>викладає з ${t.since}</small>` : ''}</span><span class="tcard__quote">${esc(t.quote)}</span><span class="tcard__more">Детальніше ${icon('arrow')}</span></span>
  </button>`;
}
export function teacherData(list) {
  const data = Object.fromEntries(list.map((t) => [t.slug, { n: t.name, p: t.photo, l: t.level, s: t.since, q: t.quote, e: t.edu, t: t.trainings, c: t.cert, a: t.about, k: t.courses }]));
  return `<script type="application/json" id="teacher-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}
export const teacherModal = () => `<dialog class="modal modal--wide" id="teacher-modal" aria-labelledby="tm-name"><div class="modal__box"><button type="button" class="close-btn modal__close js-close" aria-label="Закрити">${icon('close')}</button><div class="js-tm"></div></div></dialog>`;

export function teachersSection({ title = 'Викладачі, з якими хочеться говорити', eyebrow = 'Our teachers', pick = 12, list = null, cream = false } = {}) {
  const tl = list || TEACHERS.slice(0, pick);
  return `<section class="section${cream ? ' section--cream' : ''}" id="teachers">
  <div class="container">
    <div class="flex-between" style="margin-bottom:2rem">${sectionHead({ eyebrow, title, lead: 'Кожен викладач володіє англійською не нижче C1, має профільну освіту або міжнародні сертифікати та проходить стажування. Навчальний процес супроводжує методичний відділ.', flush: true })}<div class="carousel__nav"><button type="button" class="round-btn js-prev" aria-label="Попередні викладачі">${icon('arrow-l')}</button><button type="button" class="round-btn js-next" aria-label="Наступні викладачі">${icon('arrow')}</button></div></div>
    <div class="carousel js-carousel"><div class="carousel__track" tabindex="0" aria-label="Викладачі">${tl.map((t) => teacherCard(t)).join('')}</div></div>
    <div class="actions mt-2"><a class="btn btn--dark" href="${u('teachers/')}">Усі ${TEACHERS.length} викладачів ${arrow()}</a>${ctaBtn('Підібрати викладача безкоштовно', { type: 'teachers' }, 'btn btn--ghost')}</div>
  </div>
  ${teacherData(tl)}${teacherModal()}
</section>`;
}

// ---------- FAQ ----------
export function faqSection(items, { title = 'Відповіді на часті питання', eyebrow = 'FAQ', cream = false, id = 'faq', lead = '' } = {}) {
  const schema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((it) => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() } })) };
  const html = `<section class="section${cream ? ' section--cream' : ''}" id="${id}">
  <div class="container faq-wrap">
    <div class="faq-wrap__side">
      <p class="eyebrow">${eyebrow}</p><h2 class="h2 mt-2">${title}</h2>${lead ? `<p class="lead mt-2">${lead}</p>` : ''}
      <div class="help-card on-dark"><strong class="h3">Не знайшли відповідь?</strong><p>Напишіть нам у Telegram або зателефонуйте — менеджер відповість і допоможе з вибором курсу.</p><div class="actions"><a class="btn btn--white btn--sm" href="${SITE.telegramBot}" target="_blank" rel="noopener">${icon('telegram')} Telegram</a><a class="btn btn--ghost btn--sm" href="${SITE.phoneHref}">${icon('phone')} Подзвонити</a></div></div>
    </div>
    <div class="faq">${items.map((it, i) => `<details class="faq__item rv"${i === 0 ? ' open' : ''}><summary class="faq__q">${esc(it.q)}<span class="faq__pm">${icon('plus')}</span></summary><div class="faq__a prose">${fixLinks(it.a)}</div></details>`).join('')}</div>
  </div>
</section>`;
  return { html, schema };
}

// ---------- Steps (how to start) ----------
export function stepsSection({ title = 'Як почати: 4 простих кроки', eyebrow = 'How it works', steps, cream = false, lead = '', cta = true }) {
  return `<section class="section${cream ? ' section--cream' : ''}" id="start">
  <div class="container">
    ${sectionHead({ eyebrow, title, lead, split: !!lead })}
    <ol class="steps">${steps.map(([t, d], i) => `<li class="step rv${i === 1 ? ' step--hi' : ''}" style="--d:${i * 0.08}s"><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
    ${cta ? `<div class="actions mt-4">${ctaBtn('Залишити заявку на демо-урок', { type: 'steps' }, 'btn btn--primary btn--lg')}<a class="link" href="${SITE.phoneHref}">${icon('phone')} або зателефонуйте: ${SITE.phone}</a></div>` : ''}
  </div>
</section>`;
}

// ---------- Test banner ----------
export function testBanner({ title = 'Перевірте свій рівень англійської безкоштовно', q = 'A1? B2?' } = {}) {
  return `<section class="section section--tight"><div class="container"><div class="banner banner--violet rv">
    ${roofSvg('deco-roof', 6)}
    <div class="stack" style="--stack:1.1rem"><p class="banner__big">English Test! ${q}</p><h2 class="h2" style="font-size:clamp(1.6rem,1.2rem + 1.6vw,2.4rem)">${title}</h2><p class="lead">Миттєвий результат за шкалою CEFR. Після тесту — рекомендація, з якого курсу почати.</p><div class="actions"><a class="btn btn--white btn--lg" href="${u('test/')}">Пройти тест онлайн ${arrow()}</a></div></div>
    <div class="banner__img">${img('test-cat', 'Кіт EnglisHouse зі знаком питання')}</div>
  </div></div></section>`;
}

// ---------- Exams grid ----------
const EXAM_META = {
  CAE: ['C1 Advanced', 'Для навчання, кар’єри та імміграції', 'sky'], FCE: ['B2 First', 'Для навчання та роботи за кордоном', 'green'], PET: ['B1 Preliminary', 'Перший міжнародний іспит', 'violet'], KET: ['A2 Key', 'Для школярів та початківців', 'orange'],
  YLE: ['Starters · Movers · Flyers', 'Для дітей 6–12 років', 'sun'], 'НМТ': ['Національний мультитест', 'Середній бал наших студентів 185+', 'coral'], 'ЄВІ': ['Вступ у магістратуру', 'Середній бал наших студентів 185+', 'green'], DET: ['Duolingo English Test', 'Онлайн-іспит для вступу', 'violet'],
};
export function examsGrid() {
  return `<div class="exams">${NAV.courses.exams.map((e, i) => { const m = EXAM_META[e.code]; return `<a class="exam exam--${m[2]} rv" style="--d:${(i % 4) * 0.06}s" href="${u(e.href)}"><span class="exam__code">${e.code}</span><span class="exam__lvl">${m[0]}</span><p>${m[1]}</p>${icon('arrow-ur', 'i--arrow')}</a>`; }).join('')}</div>`;
}

// ---------- Blog ----------
export function postCard(p) {
  return `<a class="post rv" href="${SITE.url}${p.url}" target="_blank" rel="noopener"><span class="post__img">${img(p.img, '')}</span><span class="post__meta"><span class="chip chip--green">${p.cat}</span><time>${p.date}</time></span><h3>${p.title}</h3></a>`;
}
export function blogSection({ n = 3, cream = false } = {}) {
  return `<section class="section${cream ? ' section--cream' : ''}"><div class="container">
    <div class="flex-between" style="margin-bottom:2.5rem"><div class="stack rv" style="--stack:1rem"><p class="eyebrow">Blog</p><h2 class="h2">Корисне про англійську</h2></div><a class="link rv" href="${u('blog/')}">Усі статті ${arrow()}</a></div>
    <div class="posts">${BLOG.slice(0, n).map(postCard).join('')}</div>
  </div></section>`;
}

// ---------- Final CTA ----------
export function ctaSection({ title = 'Почніть з безкоштовного демо-уроку', lead = 'Методист визначить ваш рівень за шкалою CEFR, покаже онлайн-платформу та порадить програму і формат під вашу мету. Це ні до чого не зобов’язує.', who = '', ctx = '', type = 'final', id = 'signup' } = {}) {
  return `<section class="section section--dark cta" id="${id}">
  ${roofSvg('cta__roof', 4)}
  <div class="container cta__grid">
    <div class="stack" style="--stack:1.5rem">
      <p class="eyebrow">Free demo lesson</p>
      <h2 class="h2">${title}</h2>
      <p class="lead">${lead}</p>
      <ul class="checks"><li>Визначимо рівень англійської</li><li>Покажемо платформу та матеріали</li><li>Підберемо викладача, програму та розклад</li></ul>
      <ul class="contact-list mt-3">
        <li><a href="${SITE.phoneHref}"><span class="ci">${icon('phone')}</span>${SITE.phone}</a></li>
        <li><a href="${SITE.telegramBot}" target="_blank" rel="noopener"><span class="ci">${icon('telegram')}</span>Написати в Telegram</a></li>
        <li><a href="mailto:${SITE.email}"><span class="ci">${icon('mail')}</span>${SITE.email}</a></li>
      </ul>
    </div>
    <div class="cta__card rv"><h3>Запис на демо-урок</h3><p class="muted small" style="margin-bottom:1.25rem">Безкоштовно · онлайн · до 40 хвилин</p>${leadForm({ type, who, context: ctx })}</div>
  </div>
</section>`;
}

// ---------- Simple feature grid ----------
export const featGrid = (items, cols = 3) => `<div class="${cols === 2 ? 'cols-2' : items.length === 5 || items.length === 4 ? 'cols-auto' : 'cols-3'}">${items.map(([ic, t, d], i) => `<div class="feat rv" style="--d:${(i % 3) * 0.06}s"><span class="tile__ico">${icon(ic)}</span><h3>${t}</h3>${d ? `<p>${d}</p>` : ''}</div>`).join('')}</div>`;

// ---------- Level ladder ----------
const LVL_COLORS = ['#9fd8b6', '#6fc796', '#4aba7a', '#1d7a49', '#f39a5b', '#f36c21', '#b5460a', '#5b3d97'];
// Text colour per level chip, chosen for WCAG AA contrast on each background.
const LVL_TEXT = ['#0f3d27', '#0f3d27', '#0f3d27', '#fff', '#16201a', '#16201a', '#fff', '#fff'];
export function levelsLadder(levels) {
  return `<div class="levels">${levels.slice().reverse().map(([code, name, note], i, arr) => `<div class="level rv" style="--d:${i * 0.04}s"><span class="level__code" style="background:${LVL_COLORS[arr.length - 1 - i] || '#4aba7a'};color:${LVL_TEXT[arr.length - 1 - i] || '#16201a'}">${code}</span><span><b>${name}</b>${note ? `<br><span>${note}</span>` : ''}</span></div>`).join('')}</div>`;
}

// ---------- Weights bar ----------
const W_COLORS = ['#1d7a49', '#f36c21', '#7956ba', '#24a6e3', '#ffc83d'];
const W_TEXT = ['#fff', '#16201a', '#fff', '#16201a', '#16201a'];
export function weightsBar(weights) {
  return `<div class="weights"><div class="weights__bar" role="img" aria-label="${esc(weights.map(([p, l]) => `${l} ${p}`).join(', '))}">${weights.map(([p, l], i) => `<span style="flex:${parseInt(p)};background:${W_COLORS[i]};color:${W_TEXT[i]}">${parseInt(p) >= 10 ? p : ''}</span>`).join('')}</div>
  <ul class="weights__legend">${weights.map(([p, l], i) => `<li><i style="background:${W_COLORS[i]}"></i>${l}<b>${p}</b></li>`).join('')}</ul></div>`;
}

// ---------- More from EnglisHouse ----------
export function moreSection(items, { title = 'Ще в EnglisHouse', eyebrow = 'More', cream = false } = {}) {
  return `<section class="section${cream ? ' section--cream' : ''}"><div class="container">${sectionHead({ eyebrow, title })}<div class="more">${items.map(([href, im, t, d], i) => `<a class="more__card rv" style="--d:${i * 0.06}s" href="${u(href)}"><span class="more__img">${img(im, '')}</span><span class="more__body"><b>${t}</b><span>${d}</span></span></a>`).join('')}</div></div></section>`;
}

export const faqFor = (key) => FAQ[key] || [];
