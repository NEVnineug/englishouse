import { readFileSync } from 'node:fs';
import { SITE, NAV, AGE_GROUPS, CHANNELS } from '../data/site.mjs';

const IMG = JSON.parse(readFileSync(new URL('../data/imgsize.json', import.meta.url)));

// ---- per-page render state ----
export const S = { path: '', prefix: './', built: new Set(), uid: 0 };
export function setPage(path) {
  S.path = path;
  const segs = path.split('/').filter(Boolean);
  const depth = segs.length - (/\.html$/.test(path) ? 1 : 0); // a file like 404.html sits in its folder, not below it
  S.prefix = depth ? '../'.repeat(depth) : './';
  S.uid = 0;
}
export const uid = (p = 'f') => `${p}${++S.uid}`;

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const u = (href = '') => {
  if (/^(https?:|tel:|mailto:|#)/.test(href)) return href;
  const clean = href.replace(/^\//, '');
  if (clean === '' || clean === 'index.html') return S.prefix;
  return S.prefix + clean;
};
export const asset = (p) => S.prefix + 'assets/' + p;
// Map an original-site path to our page or to the live original site.
export function mapHref(href) {
  if (!href || /^(tel:|mailto:|#)/.test(href)) return href;
  let h = href.replace(/^https?:\/\/(www\.)?englishouse\.ua/, '');
  if (/^https?:/.test(h)) return h;
  const [p, hash = ''] = h.split('#');
  const key = p.replace(/^\//, '').replace(/([^/])$/, '$1/');
  if (key === '/' || key === '') return u('') + (hash ? '#' + hash : '');
  if (S.built.has(key)) return u(key) + (hash ? '#' + hash : '');
  return SITE.url + (p.startsWith('/') ? p : '/' + p) + (hash ? '#' + hash : '');
}
export const fixLinks = (html) => html.replace(/href="([^"]+)"/g, (m, h) => {
  const out = mapHref(h);
  const ext = /^https?:/.test(out);
  return `href="${out}"${ext ? ' target="_blank" rel="noopener"' : ''}`;
});

export const icon = (id, cls = '') => `<svg class="i${cls ? ' ' + cls : ''}" aria-hidden="true" focusable="false"><use href="${asset('icons.svg')}#${id}"/></svg>`;
export const arrow = () => icon('arrow', 'i--arrow');

export function img(name, alt = '', { cls = '', eager = false, sizes = '', style = '' } = {}) {
  const dim = IMG[name];
  const src = asset(`img/ill/${name}.webp`);
  const wh = dim ? ` width="${dim[0]}" height="${dim[1]}"` : '';
  return `<img src="${src}" alt="${esc(alt)}"${wh}${cls ? ` class="${cls}"` : ''}${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${sizes ? ` sizes="${sizes}"` : ''}${style ? ` style="${style}"` : ''}>`;
}
export const roofSvg = (cls = '', sw = 7) => `<svg class="${cls}" viewBox="0 0 44 26" aria-hidden="true" focusable="false"><path d="M5 21 22 5l17 16" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export const leadAttrs = ({ who = '', ctx = '', type = 'demo', title = '' } = {}) =>
  `data-lead${who ? ` data-who="${who}"` : ''}${ctx ? ` data-ctx="${esc(ctx)}"` : ''} data-type="${type}"${title ? ` data-title="${esc(title)}"` : ''}`;
export const ctaBtn = (label = 'Записатися на безкоштовний урок', opts = {}, cls = 'btn btn--primary') =>
  `<button type="button" class="${cls}" ${leadAttrs(opts)}>${label} ${arrow()}</button>`;

// ---------- Lead form ----------
export function leadForm({ type = 'demo', who = '', context = '', cta = 'Записатися на безкоштовний урок', variant = 'full', title = '' } = {}) {
  const id = uid('lf');
  const whoSeg = `<fieldset class="seg" data-req="who"><legend>Для кого навчання?</legend>${AGE_GROUPS.map((g, i) => `<input type="radio" name="age_group" value="${g.v}" id="${id}-w${i}"${who === g.v ? ' checked' : ''}><label for="${id}-w${i}">${g.label}</label>`).join('')}<span class="field__err">Оберіть, для кого навчання</span></fieldset>`;
  const chSeg = `<fieldset class="seg"><legend>Як зручніше зв’язатися?</legend>${CHANNELS.map((c, i) => `<input type="radio" name="contact_channel" value="${c.v}" id="${id}-c${i}"${i === 0 ? ' checked' : ''}><label for="${id}-c${i}">${icon(c.icon)}${c.label}</label>`).join('')}</fieldset>`;
  const name = `<div class="field"><label for="${id}-n">Ваше ім’я</label><input class="input" id="${id}-n" name="name" type="text" autocomplete="given-name" placeholder="Наприклад, Олена" required minlength="2"><span class="field__err">Вкажіть ім’я</span></div>`;
  const phone = `<div class="field"><label for="${id}-p">Телефон</label><input class="input" id="${id}-p" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+380 __ ___ __ __" required><span class="field__err">Перевірте номер телефону</span></div>`;
  const hidden = `<input type="hidden" name="form_type" value="${type}"><input type="hidden" name="context" value="${esc(context)}"><input type="hidden" name="page" value=""><input type="hidden" name="utm_source" value=""><input type="hidden" name="utm_medium" value=""><input type="hidden" name="utm_campaign" value=""><div class="hp" aria-hidden="true"><label>Не заповнюйте<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>`;
  const note = `<p class="form__note">Натискаючи кнопку, ви погоджуєтесь з <a href="${u('terms-of-service/')}">умовами надання послуг</a>. Без спаму — лише зв’язок щодо навчання.</p>`;
  if (variant === 'quick') {
    const sel = `<div class="field"><label for="${id}-w">Для кого навчання?</label><select class="select" id="${id}-w" name="age_group" required><option value="" disabled${who ? '' : ' selected'}>Оберіть</option>${AGE_GROUPS.map((g) => `<option value="${g.v}"${who === g.v ? ' selected' : ''}>${g.label}</option>`).join('')}</select><span class="field__err">Оберіть варіант</span></div>`;
    return `<form class="form js-lead" novalidate>${hidden}<div class="quick__row">${sel}${name}${phone}<button class="btn btn--primary btn--lg" type="submit">${cta}</button></div>${chSeg}</form>`;
  }
  return `<form class="form js-lead" novalidate>${hidden}${title ? `<p class="form__context">${esc(title)}</p>` : '<p class="form__context"></p>'}${whoSeg}${name}${phone}${chSeg}<button class="btn btn--primary btn--lg btn--block" type="submit">${cta} ${arrow()}</button><p class="form__meta">${icon('clock')}Менеджер зв’яжеться протягом 15 хвилин у робочий час</p>${note}</form>`;
}

// ---------- Header ----------
function megaCourses() {
  const c = NAV.courses;
  const link = (l) => `<a class="drop__link" href="${u(l.href)}"><span class="drop__ico">${icon(l.icon)}</span><span><strong>${l.label}</strong><small>${l.note}</small></span></a>`;
  const ex = (l) => `<a class="drop__link" href="${u(l.href)}"><span class="drop__code" style="background:${l.c}">${l.code}</span><span><strong>${l.code === 'НМТ' || l.code === 'ЄВІ' ? 'Підготовка до ' + l.code : l.code + ' · ' + l.label.split(' ')[0]}</strong><small>${l.label}</small></span></a>`;
  return `<div class="drop drop--mega" id="mega-courses">
    <div><p class="drop__title">За віком</p>${c.age.map(link).join('')}<p class="drop__title" style="margin-top:.5rem">Спецкурси</p>${c.special.map(link).join('')}</div>
    <div><p class="drop__title">Cambridge English</p>${c.exams.slice(0, 5).map(ex).join('')}</div>
    <div><p class="drop__title">Державні та онлайн-іспити</p>${c.exams.slice(5).map(ex).join('')}<a class="drop__link" href="${u('price/')}"><span class="drop__ico">${icon('card')}</span><span><strong>Усі ціни</strong><small>Від 11 $ за заняття</small></span></a></div>
    <div class="drop__card"><strong>Не знаєте, що обрати?</strong><p>На безкоштовному демо-уроці методист визначить рівень і підбере програму під вашу мету.</p><button type="button" class="btn btn--primary btn--sm" ${leadAttrs({ type: 'menu' })}>Безкоштовний урок</button></div>
  </div>`;
}
function dropSchool() {
  return `<div class="drop" id="drop-school" style="min-width:300px">${NAV.school.map((l) => `<a class="drop__link" href="${u(l.href)}"><span class="drop__ico">${icon(l.icon)}</span><span><strong>${l.label}</strong>${l.note ? `<small>${l.note}</small>` : ''}</span></a>`).join('')}</div>`;
}
const cur = (href) => (S.path === href ? ' aria-current="page"' : '');

export function header() {
  return `<a class="skip" href="#main">Перейти до змісту</a>
<div class="promo" id="promo" data-promo="${SITE.promo.id}"><div class="container promo__in"><span class="promo__text">${SITE.promo.text}</span><button type="button" class="promo__cta" ${leadAttrs({ type: 'promo', ctx: 'Акція: +5 занять у грудні', title: 'English під ялинку: +5 занять у подарунок' })}><span class="promo__long">${SITE.promo.cta} →</span><span class="promo__short">🎄 +5 занять у подарунок у грудні →</span></button><button type="button" class="promo__close" aria-label="Закрити оголошення">${icon('close')}</button></div></div>
<header class="header" id="header">
  <div class="container header__in">
    <a class="logo" href="${u('')}" aria-label="EnglisHouse — на головну"><img src="${asset('img/brand/logo_ukr.svg')}" alt="EnglisHouse — школа англійської мови" width="173" height="47"></a>
    <nav class="nav" aria-label="Головне меню">
      <ul class="nav__list">
        <li class="nav__item" data-drop><button type="button" class="nav__link" aria-expanded="false" aria-controls="mega-courses">Курси ${icon('chev')}</button>${megaCourses()}</li>
        <li class="nav__item"><a class="nav__link" href="${u('price/')}"${cur('price/')}>Ціни</a></li>
        <li class="nav__item"><a class="nav__link" href="${u('teachers/')}"${cur('teachers/')}>Викладачі</a></li>
        <li class="nav__item"><a class="nav__link" href="${u('test/')}"${cur('test/')}>Тест рівня</a></li>
        <li class="nav__item" data-drop><button type="button" class="nav__link" aria-expanded="false" aria-controls="drop-school">Школа ${icon('chev')}</button>${dropSchool()}</li>
        <li class="nav__item"><a class="nav__link" href="${u('pay/')}"${cur('pay/')}>Оплатити</a></li>
      </ul>
    </nav>
    <div class="header__right">
      <div class="header__phone"><a href="${SITE.phoneHref}">${SITE.phone}</a><span>${SITE.hours}, щодня</span></div>
      <button type="button" class="btn btn--primary btn--sm header__cta" ${leadAttrs({ type: 'header' })}>Безкоштовний урок</button>
      <button type="button" class="burger" aria-label="Відкрити меню" aria-expanded="false" aria-controls="mnav"><span></span></button>
    </div>
  </div>
</header>
<div class="mnav" id="mnav" aria-label="Мобільне меню" aria-hidden="true">
  <div class="mnav__top"><a class="logo" href="${u('')}"><img src="${asset('img/brand/logo_ukr.svg')}" alt="EnglisHouse" width="173" height="47"></a><button type="button" class="close-btn js-mnav-close" aria-label="Закрити меню">${icon('close')}</button></div>
  <div class="mnav__body">
    <details class="mnav__group" open><summary>Курси ${icon('plus')}</summary><div class="mnav__links">
      ${NAV.courses.age.map((l) => `<a href="${u(l.href)}">${l.label}</a>`).join('')}
      <p class="mnav__sub">Іспити</p>${NAV.courses.exams.map((l) => `<a href="${u(l.href)}">${l.code} <small>${l.label}</small></a>`).join('')}
      <p class="mnav__sub">Спецкурси</p>${NAV.courses.special.map((l) => `<a href="${u(l.href)}">${l.label}</a>`).join('')}
    </div></details>
    <a class="mnav__single" href="${u('price/')}">Ціни ${icon('arrow')}</a>
    <a class="mnav__single" href="${u('teachers/')}">Викладачі ${icon('arrow')}</a>
    <a class="mnav__single" href="${u('test/')}">Тест рівня англійської ${icon('arrow')}</a>
    <details class="mnav__group"><summary>Школа ${icon('plus')}</summary><div class="mnav__links">${NAV.school.map((l) => `<a href="${u(l.href)}">${l.label}</a>`).join('')}</div></details>
    <a class="mnav__single" href="${u('pay/')}">Оплатити online ${icon('arrow')}</a>
  </div>
  <div class="mnav__foot">
    <button type="button" class="btn btn--primary btn--block" ${leadAttrs({ type: 'mobile-menu' })}>Записатися на безкоштовний урок</button>
    <div class="mnav__contacts"><a class="mnav__phone" href="${SITE.phoneHref}">${SITE.phone}</a><div class="socials"><a class="social" href="${SITE.telegramBot}" target="_blank" rel="noopener" aria-label="Написати в Telegram">${icon('telegram')}</a><a class="social" href="${SITE.socials[0].href}" target="_blank" rel="noopener" aria-label="Instagram">${icon('instagram')}</a></div></div>
  </div>
</div>`;
}

// ---------- Footer ----------
export function footer() {
  const col = (t, links) => `<div><h2>${t}</h2><ul>${links.map(([h, l]) => `<li><a href="${/^https?:/.test(h) ? h : u(h)}"${/^https?:/.test(h) ? ' target="_blank" rel="noopener"' : ''}>${l}</a></li>`).join('')}</ul></div>`;
  return `<footer class="footer on-dark">
  <div class="container">
    <div class="footer__top">
      <div class="footer__brand">
        <a href="${u('')}" aria-label="EnglisHouse — на головну"><img src="${asset('img/brand/logo_white.svg')}" alt="EnglisHouse" width="173" height="47" loading="lazy"></a>
        <p>Школа англійської мови для українців по всьому світу. Онлайн-курси для дорослих, школярів і дітей від 3 років та 4 школи у Дніпрі.</p>
        <div><a class="footer__phone" href="${SITE.phoneHref}">${SITE.phone}</a><p class="xs" style="margin-top:.25rem">${SITE.hours} · <a href="mailto:${SITE.email}">${SITE.email}</a></p></div>
        <div class="socials">${SITE.socials.map((s) => `<a class="social" href="${s.href}" target="_blank" rel="noopener" aria-label="${s.label}">${icon(s.id)}</a>`).join('')}</div>
      </div>
      ${col('Курси', [['online-for-adults/', 'Для дорослих'], ['online-for-schoolchildren/', 'Для школярів'], ['online-for-children/', 'Для малюків'], ['dynamic-speaking-english-course-online-adults/', 'Speaking-курс'], ['dynamic-speaking-english-course-online-children/', 'Speaking-курс для дітей'], ['it-courses-online/', 'IT-курс + English'], ['gift/', 'Англійська у подарунок']])}
      ${col('Іспити', NAV.courses.exams.map((e) => [e.href, `Підготовка до ${e.code === 'YLE' ? 'Starters, Movers, Flyers' : e.code === 'DET' ? 'Duolingo' : e.code}`]))}
      ${col('Студенту', [[SITE.platform, 'Online-платформа'], ['test/', 'Тест з англійської'], ['price/', 'Вартість'], ['pay/', 'Оплатити online'], ['terms-of-service/', 'Умови надання послуг'], ['about-us/', 'Про нас'], ['teachers/', 'Викладачі'], ['english-in-dnipro/', 'Навчання у Дніпрі'], ['online-in-poland/', 'Навчання у Польщі'], ['online-in-czech-republic/', 'Навчання у Чехії'], ['online-in-europe/', 'Навчання у Європі'], ['blog/', 'Блог'], ['contacts/', 'Контакти']])}
    </div>
    <div class="footer__bottom"><span>© 2004–2026 EnglisHouse. Всі права захищені.</span><span style="display:flex;align-items:center;gap:.75rem">Офіційний центр підготовки <img src="${asset('img/brand/cambridge.webp')}" alt="Cambridge English Exam Preparation Centre" width="213" height="35" loading="lazy"></span></div>
  </div>
</footer>
<div class="mbar" id="mbar"><a class="mbar__ico" href="${SITE.phoneHref}" aria-label="Зателефонувати">${icon('phone')}</a><a class="mbar__ico" href="${SITE.telegramBot}" target="_blank" rel="noopener" aria-label="Написати в Telegram">${icon('telegram')}</a><button type="button" class="btn btn--primary" ${leadAttrs({ type: 'sticky' })}>Безкоштовний урок</button></div>
<dialog class="modal" id="lead-modal" aria-labelledby="lead-modal-title">
  <div class="modal__box">
    <button type="button" class="close-btn modal__close js-close" aria-label="Закрити">${icon('close')}</button>
    <div class="modal__head"><span class="eyebrow">Безкоштовно · до 40 хвилин</span><h2 id="lead-modal-title">Запис на демо-урок</h2><p>Визначимо рівень англійської, познайомимось і підберемо зручний формат навчання.</p></div>
    ${leadForm({ type: 'modal' })}
  </div>
</dialog>
<template id="tpl-ok"><div class="form-ok" role="status"><span class="form-ok__ico">${icon('check')}</span><h3 class="h3">Дякуємо, заявку прийнято!</h3><p class="muted">Менеджер зв’яжеться з вами протягом 15 хвилин у робочий час, щоб узгодити дату й час демо-уроку.</p><div class="actions"><a class="btn btn--dark btn--sm" href="${u('test/')}">Поки чекаєте — пройдіть тест рівня</a><a class="link" href="${SITE.telegramBot}" target="_blank" rel="noopener">${icon('telegram')} Написати в Telegram</a></div></div></template>`;
}

// ---------- Document ----------
export function documentHtml({ title, description, path, body, schema = [], ogImage = 'img/ill/family-wide.webp', bodyClass = '', canonicalPath = null, noindex = false }) {
  const canonical = SITE.url + '/' + (canonicalPath ?? path);
  const org = {
    '@context': 'https://schema.org', '@type': 'EducationalOrganization', name: 'EnglisHouse', url: SITE.url + '/', telephone: '+380675399149', email: SITE.email, foundingDate: '2004',
    logo: SITE.url + '/public/prod/img/logo_ukr.svg', sameAs: SITE.socials.map((s) => s.href),
  };
  const ld = [org, ...schema].map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');
  return `<!doctype html>
<html lang="uk" class="no-js">
<head>
<meta charset="utf-8">${path === '404.html' ? `\n<script>(function(){var p=location.pathname,i=p.indexOf('/docs/'),s=p.split('/')[1];var b=i>-1?p.slice(0,i+6):(/github\\.io$/.test(location.hostname)&&s?'/'+s+'/':'/');document.write('<base href="'+b+'">');})();</script>` : ''}
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">${noindex ? '\n<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="#f7efe8">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Школа EnglisHouse">
<meta property="og:locale" content="uk_UA">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE.url}/uploads/media/default/0001/01/2ac16a3ea27ae0f85e89956740c9e362263b4c0c.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${asset('img/brand/favicon.svg')}" type="image/svg+xml">
<link rel="apple-touch-icon" href="${asset('img/brand/apple-touch-icon.png')}">
<link rel="preload" href="${asset('fonts/montserrat-cyrillic-wght-normal.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${asset('css/main.css')}">
<script>document.documentElement.className='js';</script>
${ld}
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''} data-endpoint="${esc(SITE.leadEndpoint)}">
${header()}
<main id="main">
${body}
</main>
${footer()}
<script src="${asset('js/main.js')}" defer></script>
</body>
</html>
`;
}
