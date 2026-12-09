import { u, icon, arrow, img, ctaBtn, uid, esc } from '../lib/core.mjs';
import { pageHero, sectionHead, priceCard, discountCard, stagesTabs, teachersSection, faqSection, testBanner, ctaSection, featGrid, blogSection, faqFor, crumbSchema, TEACHERS } from '../lib/components.mjs';
import { SITE, PRICES, SCHOOLS, NAV } from '../data/site.mjs';

// Content from englishouse.ua: online-in-poland, online-in-czech-republic, online-in-europe, english-in-dnipro.
const clone = (key, patch = {}) => PRICES[key].plans.map((p, i) => ({ ...p, ...(patch[i] || {}) }));
const p = (t) => `<p>${t}</p>`;
const ul = (items) => `<ul class="checks checks--sm">${items.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const tabImg = (name) => `<div class="stages__img">${img(name, '')}</div>`;

function priceGroups(groups, ctxBase) {
  const id = uid('rp');
  return `<div class="js-tabs"><div class="tabs tabs--scroll" role="tablist" aria-label="Для кого">${groups.map(([l], i) => `<button class="tab" role="tab" type="button" id="${id}-t${i}" aria-controls="${id}-p${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${l}</button>`).join('')}</div>
  ${groups.map(([l, plans, who], i) => `<div class="tabpanel mt-3" role="tabpanel" id="${id}-p${i}" aria-labelledby="${id}-t${i}"${i === 0 ? '' : ' hidden'}><div class="prices${plans.length === 2 ? ' prices--2' : ''}">${plans.map((pl) => priceCard(pl, `${ctxBase} · ${l.toLowerCase()}`, who)).join('')}</div></div>`).join('')}</div>`;
}

const ABROAD_TABS = (where) => [
  ['Безкоштовне вступне заняття', p(`Онлайн-вивчення англійської ${where} — процес, результат якого насамперед залежить від ваших очікувань і цілей. На безкоштовному вступному онлайн-занятті методист визначить ваш рівень, цілі й часові обмеження та врахує попередній досвід вивчення мови.`) + p('Ви зможете протестувати онлайн-платформу і узгодити розклад, інтенсивність та дату початку навчання.') + tabImg('free-lesson-2')],
  ['Вибір онлайн-курсу', p('Методист запропонує програму відповідно до ваших цілей:') + ul(['<b>Розмовний курс</b> — якщо знаєте граматику, але невпевнено використовуєте її в розмові. Розширює словниковий запас і покращує listening skills.', '<b>Граматичний курс</b> — якщо словниковий запас є, але ви використовуєте його хаотично.', 'Курси можна поєднувати — за бажанням і рівнем.', '<b>Підготовка до міжнародних іспитів</b> — якщо потрібен сертифікат.', '<b>Співбесіда англійською</b> — онлайн-заняття з носієм мови.'])],
  ['Заняття з Native Speaker', p('Крім основних занять з локальним викладачем — безкоштовні розмовні бонусні клуби онлайн на вихідних. Для глибшого спілкування — курс розмовної англійської з носієм, індивідуально або в групі.') + p('Особливо рекомендуємо для конкретної мети: відрядження чи відпустка за кордоном, співбесіда в міжнародну компанію, виставка, презентація чи конференція.') + tabImg('native')],
  ['Бонусні клуби', p('Щомісяця — безкоштовні розмовні онлайн-заняття для студентів онлайн-курсів, дітей і дорослих: тематична зустріч з носієм мови й повне занурення в англомовне середовище. Методист повідомить дату клубу згідно з вашою програмою і рівнем.') + tabImg('clubs')],
  ['Сертифікат', p('Після проходження рівня та успішного тесту — сертифікат школи, що підтверджує рівень.') + p('EnglisHouse — офіційний сертифікований центр підготовки до міжнародних іспитів: A2 Key (KET), B1 Preliminary (PET), B2 First (FCE), C1 Advanced (CAE). Сертифікати Cambridge не мають терміну давності — перевага для стажування, програм обміну та резюме в міжнародну компанію.') + tabImg('certificate')],
];

const EXAM_TILES = ['CAE', 'FCE', 'PET', 'KET', 'YLE', 'DET'].map((c) => NAV.courses.exams.find((e) => e.code === c));

const REGIONS = {
  poland: {
    path: 'online-in-poland/', crumb: 'Навчання у Польщі', country: 'Польщі',
    title: 'Курси англійської онлайн у Польщі для дорослих і дітей | EnglisHouse',
    description: 'Онлайн-курси англійської для українців у Польщі: дорослим, школярам і дітям від 3 років. Пояснюємо українською, графік за польським часом, оплата в злотих — від 50 zl за заняття.',
    eyebrow: 'Старт набору на грудень для дорослих і школярів',
    h1: 'Курси англійської онлайн <span class="hl">у Польщі</span>',
    lead: `Підвищуйте рівень англійської для життя, роботи та подорожей. Навчаємо онлайн по всій Польщі! Дізнайтеся більше за номером <a class="link" href="${SITE.phonePlHref}">${SITE.phonePl}</a>.`,
    price: '50 zl', image: 'family-poland',
    perks: [['chat', 'Пояснюємо українською', 'Складні теми викладачі пояснюють українською — не доведеться вчити англійську через польську.'], ['clock', 'Графік за польським часом', 'Заняття з 8:00 до 20:00 за польським часом (9:00–21:00 за Києвом).'], ['card', 'Оплата в злотих', 'Від 50 zl за заняття, пакетами від 5 уроків. Знижки до 25%.']],
    localExams: [['Ósmoklasisty', 'Egzamin ósmoklasisty'], ['Matura', 'Egzamin maturalny']],
    whyIntro: 'Тисячі задоволених студентів, сертифіковані викладачі, власна онлайн-платформа, ефективні методики та сотні digital-ресурсів.',
    whyLocal: 'Навчаємо online по всій Польщі',
    startText: 'Хочете вивчати англійську в Польщі, але не знаєте, який формат підійде, скільки разів на тиждень займатися і як довго до рівня «Вільно розмовляю»? Методист чекає вас на безкоштовному першому онлайн-уроці: обговоримо мету, терміни та ефективну програму саме для вас.',
    where: 'у Польщі',
    prices: [['Дорослим', clone('adults'), 'adult'], ['Школярам', clone('school'), 'teen'], ['Дошкільнятам', clone('kids'), 'kid36']],
    priceNote: 'Ціни вказані в доларах за одне заняття, вже зі знижкою 10%. Оплата можлива в злотих — від 50 zl за заняття.',
  },
  czech: {
    path: 'online-in-czech-republic/', crumb: 'Навчання у Чехії', country: 'Чехії',
    title: 'Курси англійської онлайн у Чехії для дорослих і школярів | EnglisHouse',
    description: 'Онлайн-курси англійської для українців у Чехії: дорослим, школярам і дітям від 3 років. Пояснюємо українською, графік за місцевим часом, оплата в євро — від 12 € за заняття.',
    eyebrow: 'Старт набору на грудень для дорослих і школярів',
    h1: 'Курси англійської онлайн <span class="hl">у Чехії</span>',
    lead: `Підвищуйте рівень англійської для життя, роботи та подорожей. Навчаємо онлайн у Чехії! Дізнайтеся більше за номером <a class="link" href="${SITE.phonePlHref}">${SITE.phonePl}</a>.`,
    price: '12 €', image: 'family-czech',
    perks: [['chat', 'Пояснюємо українською', 'Складні теми викладачі пояснюють українською — вчити англійську простіше рідною мовою.'], ['clock', 'Графік за місцевим часом', 'Заняття з 8:00 до 20:00 за центральноєвропейським часом.'], ['card', 'Оплата в євро', 'Від 12 € за заняття, пакетами від 5 уроків. Знижки до 25%.']],
    localExams: [],
    whyIntro: 'Тисячі задоволених студентів, сертифіковані викладачі, власна онлайн-платформа, ефективні методики та сотні digital-ресурсів.',
    whyLocal: 'Навчаємо online в Чехії',
    startText: 'Хочете почати вивчення англійської в Чехії онлайн, але не знаєте, який формат підійде, скільки разів на тиждень займатися і як довго до рівня «Вільно розмовляю»? Методист чекає вас на безкоштовному першому онлайн-уроці: обговоримо мету, терміни та ефективну програму саме для вас.',
    where: 'у Чехії',
    prices: [['Дорослим', clone('adults', { 2: { price: '17' } }), 'adult'], ['Школярам', clone('school'), 'teen'], ['Дошкільнятам', clone('kids', { 1: { price: '14' } }), 'kid36']],
    priceNote: 'Ціни вказані в доларах за одне заняття, вже зі знижкою 10%. Оплата здійснюється в євро.',
  },
  europe: {
    path: 'online-in-europe/', crumb: 'Навчання у Європі', country: 'Європі',
    title: 'Курси англійської онлайн у Європі для українців | EnglisHouse',
    description: 'Онлайн-курси англійської для українців у будь-якій країні Європи: дорослим, школярам і дітям від 3 років. Пояснюємо українською, графік за вашим часовим поясом, оплата в євро.',
    eyebrow: 'Старт набору на грудень для дорослих і школярів',
    h1: 'Курси англійської онлайн <span class="hl">у країнах Європи</span>',
    lead: `Підвищуйте рівень англійської для життя, роботи та подорожей. Навчаємо онлайн у будь-якій країні Європи! Дізнайтеся більше за номером <a class="link" href="${SITE.phonePlHref}">${SITE.phonePl}</a>.`,
    price: '', image: 'family-europe',
    perks: [['chat', 'Пояснюємо українською', 'Складні теми викладачі пояснюють українською — вчити англійську простіше рідною мовою.'], ['clock', 'За вашим часовим поясом', 'Центральна Європа — з 8:00 до 20:00; Велика Британія, Ірландія, Португалія — з 7:00 до 19:00.'], ['refresh', 'Переїзд — не проблема', 'Після переїзду продовжуєте з тим самим викладачем, а прогрес і оплачений пакет зберігаються.']],
    localExams: [],
    whyIntro: 'Тисячі задоволених студентів, сертифіковані викладачі, власна онлайн-платформа, ефективні методики та сотні digital-ресурсів.',
    whyLocal: 'Навчаємо online в будь-якій країні Європи',
    startText: 'Хочете почати онлайн-навчання англійської в Європі, але не знаєте, який формат підійде, скільки разів на тиждень займатися і як довго до рівня «Вільно розмовляю»? Методист чекає вас на безкоштовному першому онлайн-уроці: обговоримо мету, терміни та ефективну програму саме для вас.',
    where: 'у країнах Європи',
    prices: [['Дорослим', clone('adults', { 2: { price: '17' } }), 'adult'], ['Школярам', clone('school'), 'teen'], ['Дошкільнятам', clone('kids', { 1: { price: '14' } }), 'kid36']],
    priceNote: 'Ціни вказані в доларах за одне заняття, вже зі знижкою 10%. Оплата здійснюється в євро.',
  },
};

function abroad(c) {
  const faq = faqSection(faqFor(c.path.replace('/', '')), { cream: true });
  const hero = pageHero({
    crumbs: [[c.path, c.crumb]], eyebrow: c.eyebrow, title: c.h1, lead: c.lead,
    bullets: ['Чіткий план на досягнення кожного рівня', 'Онлайн-платформа для тренувань і закріплення матеріалу', 'Гнучкий графік і вибір інтенсивності', 'Сучасні матеріали з онлайн-ресурсами'],
    price: c.price, facts: [['video', 'Zoom, 60 хв'], ['users', 'Міні-група 2–4 або індивідуально']],
    image: c.image, imageAlt: `Українська родина вивчає англійську ${c.where}`, who: '', ctx: c.crumb, type: 'region-hero', secondary: { href: '#prices', label: 'Ціни' },
  });
  const perks = `<section class="section section--tight"><div class="container"><div class="perks">${c.perks.map(([ic, t, d], i) => `<div class="perk rv" style="--d:${i * 0.06}s"><span class="tile__ico">${icon(ic)}</span><div><h3>${t}</h3><p>${d}</p></div></div>`).join('')}</div></div></section>`;
  const courses = `<section class="section" id="courses"><div class="container">
    ${sectionHead({ eyebrow: 'Courses', title: `Курси для українців у ${c.country}`, lead: 'Для дітей від 3 років, школярів і дорослих: загальна та розмовна англійська, підготовка до іспитів, IT-курс.', split: true })}
    <div class="aud-links">
      <a class="mini rv" href="${u('online-for-adults/')}"><span class="mini__ico">${icon('briefcase')}</span><span><strong>Дорослим</strong><span>Загальна, розмовна, бізнес-англійська, A0–C1</span></span>${arrow()}</a>
      <a class="mini rv" href="${u('online-for-schoolchildren/')}"><span class="mini__ico" style="background:var(--sun-50);color:#8a5a00">${icon('backpack')}</span><span><strong>Школярам</strong><span>Загальний курс, Cambridge${c.localExams.length ? ', Ósmoklasisty, Matura' : ''}</span></span>${arrow()}</a>
      <a class="mini rv" href="${u('online-for-children/')}"><span class="mini__ico" style="background:var(--orange-50);color:var(--orange-700)">${icon('baby')}</span><span><strong>Малюкам від 3 років</strong><span>Ігрові заняття, носій мови, Cambridge YLE</span></span>${arrow()}</a>
    </div>
    <div class="chips mt-3">${c.localExams.map(([code, n]) => `<button type="button" class="chip chip--link" ${`data-lead data-ctx="${esc(n)} (${c.crumb})" data-type="region-exam" data-who="teen"`}><b>${code}</b> exam</button>`).join('')}${EXAM_TILES.map((e) => `<a class="chip chip--link" href="${u(e.href)}"><b>${e.code}</b> exam ${icon('arrow-ur')}</a>`).join('')}<a class="chip chip--link" href="${u('it-courses-online/')}"><b>IT&amp;AI</b> english kids ${icon('arrow-ur')}</a><a class="chip chip--link" href="${u('dynamic-speaking-english-course-online-adults/')}"><b>Speaking</b> course ${icon('arrow-ur')}</a></div>
  </div></section>`;
  const why = `<section class="section section--cream"><div class="container">${sectionHead({ eyebrow: 'Why EnglisHouse', title: 'Чому варто вчитися у нас', lead: c.whyIntro, split: true })}${featGrid([['award', 'Сертифікований центр by Cambridge English'], ['chart', 'Навчання за міжнародною системою CEFR'], ['home', 'Займайтеся онлайн у будь-якому зручному місці'], ['globe', c.whyLocal], ['laptop', 'Ефективна online-платформа для тренувань']].map(([i, t]) => [i, t, '']))}</div></section>`;
  const prices = `<section class="section" id="prices"><div class="container">
    ${sectionHead({ eyebrow: 'Prices', title: 'Вартість навчання онлайн', lead: c.priceNote, split: true })}
    <div class="price-layout price-layout--wide"><div>${priceGroups(c.prices, c.crumb)}</div>${discountCard()}</div>
  </div></section>`;
  const process = `<section class="section section--ink" id="process"><div class="container"><div class="split split--40" style="align-items:start">
    <div class="stack" style="--stack:1.25rem"><p class="eyebrow">How to start</p><h2 class="h2">Як почати навчатися</h2><p class="lead">${c.startText}</p>
      <ol class="mini-steps">${['Подзвоніть або натисніть «Хочу вчитися»', 'Оберіть оптимальний формат навчання', 'Пройдіть перше безкоштовне заняття', 'Оплатіть пакет навчання', 'Пориньте в англійську атмосферу'].map((s) => `<li>${s}</li>`).join('')}</ol>
      <div class="actions mt-1">${ctaBtn('Хочу вчитися', { ctx: c.crumb, type: 'region-start' }, 'btn btn--primary btn--lg')}</div></div>
    <div class="stack" style="--stack:1rem"><p class="eyebrow">Процес навчання</p>${stagesTabs(ABROAD_TABS(c.where), { label: 'Процес навчання' })}</div>
  </div></div></section>`;
  const body = [hero, perks, courses, why, prices, process, teachersSection({ list: TEACHERS.slice(0, 12) }), testBanner(), faq.html, ctaSection({ ctx: c.crumb, type: 'region-final', title: `Безкоштовний демо-урок з будь-якого міста ${c.country}`, lead: 'Менеджер зв’яжеться протягом 15 хвилин у робочий час, і ви разом узгодите зручні дату й час за місцевим часом. Методист визначить рівень і порадить програму.' })].join('\n');
  return { body, schema: [faq.schema, crumbSchema([[c.path, c.crumb]])] };
}

// ---------- /english-in-dnipro/ ----------
function dnipro() {
  const faq = faqSection(faqFor('english-in-dnipro'), { cream: true });
  const card = (cls, tag, title, text, items, href, im, who) => `<article class="aud__card ${cls} rv"><p class="aud__tag">${tag}</p><h3>${title}</h3><p>${text}</p><ul class="roofs">${items.map((x) => `<li>${x}</li>`).join('')}</ul><div class="aud__img">${img(im, '')}</div><div class="aud__foot"><a class="link" style="white-space:nowrap" href="${u(href)}">Онлайн ${arrow()}</a>${ctaBtn('Записатися', { who, ctx: `Дніпро офлайн: ${tag.toLowerCase()}`, type: 'dnipro-aud' }, 'btn btn--dark btn--sm')}</div></article>`;
  const body = [
    pageHero({
      crumbs: [['english-in-dnipro/', 'Навчання у Дніпрі']], eyebrow: '4 школи у Дніпрі · офлайн та online',
      title: 'Курси англійської мови <span class="hl">у Дніпрі</span>',
      lead: 'Тисячі задоволених студентів, сертифіковані викладачі, ефективні методики, сотні розмовних клубів і спецкурсів. Школа поряд з домом — або online.',
      bullets: ['Міні-групи 2–4 студенти, групи 5–7 студентів та індивідуальні уроки', 'Для дітей від 3 років, школярів і дорослих', 'Затишні класи з живим спілкуванням'],
      facts: [['pin', 'Правий і Лівий берег'], ['award', 'Офіційний центр Cambridge']],
      image: 'city', imageAlt: 'Ілюстрація: школа EnglisHouse у Дніпрі', who: '', ctx: 'Навчання у Дніпрі (офлайн)', type: 'dnipro-hero', secondary: { href: '#schools', label: 'Адреси шкіл' },
    }),
    `<section class="section section--cream" id="schools"><div class="container">
      ${sectionHead({ eyebrow: 'Our schools', title: 'Оберіть школу поряд з домом', lead: `Телефон для всіх шкіл: <a class="link" href="${SITE.phoneHref}">${SITE.phone}</a>, щодня з 9:00 до 19:00.`, split: true })}
      <div class="schools">${SCHOOLS.map((s) => `<article class="school rv"><span class="school__tag">${s.tag}</span><h3>${s.addr}</h3><p><a href="mailto:${s.email}">${s.email}</a></p><a class="link" href="https://www.google.com/maps/search/${encodeURIComponent('EnglisHouse Дніпро ' + s.addr)}" target="_blank" rel="noopener">${icon('pin')} На карті ${arrow()}</a></article>`).join('')}</div>
    </div></section>`,
    `<section class="section"><div class="container">
      ${sectionHead({ eyebrow: 'Courses', title: 'Курси для всієї родини', lead: 'Обирайте зручний формат: офлайн у Дніпрі або online, у групі чи індивідуально, з носієм мови або локальним викладачем.', split: true })}
      <div class="cols-3 cols-3--cards">
        ${card('aud__card--paper', 'Для дорослих', 'Англійська для навчання, роботи і подорожей', 'Офлайн або online, у групі чи індивідуально, з носієм мови або локальним викладачем.', ['Тренуйте лексику на online-платформі', 'Говоріть грамотно за методикою таблиць', 'Контролюйте прогрес з методистом', 'Підтверджуйте знання сертифікатом Cambridge English', 'Складайте ЄВІ з англійської для вступу в магістратуру'], 'online-for-adults/', 'adults', 'adult')}
        ${card('aud__card--sun', 'Для школярів', 'Грант на навчання, стажування, подорожі', 'Вивчай англійську разом з нами — у школі поряд з домом або online. Група або індивідуальні заняття.', ['Загальний курс', 'Заняття з носієм мови', 'Підготовка до Cambridge Exams', 'Підготовка до НМТ (ЗНО) з англійської'], 'online-for-schoolchildren/', 'teens', 'teen')}
        ${card('aud__card--orange', 'Для малюків', 'Перша англійська з 3 років', 'Простір English Everywhere, цікаві ігри, яскраві матеріали та уважні педагоги.', ['Заняття в групі та індивідуально', 'Курс English Time з носієм мови', 'Курс English Online для малюків', 'Курс English для дитячих садків'], 'online-for-children/', 'kids', 'kid36')}
      </div>
      <div class="chips mt-4">${NAV.courses.exams.map((e) => `<a class="chip chip--link" href="${u(e.href)}"><b>${e.code}</b> exam ${icon('arrow-ur')}</a>`).join('')}<a class="chip chip--link" href="${u('it-courses-online/')}"><b>IT&amp;AI</b> english kids ${icon('arrow-ur')}</a><a class="chip chip--link" href="${u('dynamic-speaking-english-course-online-adults/')}"><b>Speaking</b> course ${icon('arrow-ur')}</a></div>
    </div></section>`,
    `<section class="section section--ink"><div class="container"><div class="split split--40" style="align-items:center">
      <div class="stack" style="--stack:1.25rem"><p class="eyebrow">How to start</p><h2 class="h2">Як почати вивчення англійської у Дніпрі</h2><p class="lead">Не знаєте, який формат підійде, скільки разів на тиждень займатися і як довго до рівня «Вільно кажу»? Методист чекає вас на безкоштовному вступному занятті (до 40 хвилин у Zoom або Google Meet): визначимо рівень, обговоримо цілі та терміни.</p></div>
      <div class="stack" style="--stack:1.5rem"><ol class="mini-steps mini-steps--lg">${['Подзвоніть або натисніть «Хочу вчитися»', 'Оберіть оптимальний формат навчання', 'Пройдіть перше безкоштовне заняття', 'Оплатіть перший пакет навчання', 'Пориньте в англійську атмосферу'].map((s) => `<li>${s}</li>`).join('')}</ol>
      <div class="actions">${ctaBtn('Хочу вчитися', { ctx: 'Навчання у Дніпрі (офлайн)', type: 'dnipro-start' }, 'btn btn--primary btn--lg')}<a class="btn btn--ghost btn--lg" href="${SITE.phoneHref}">${icon('phone')} ${SITE.phone}</a></div></div>
    </div></div></section>`,
    teachersSection({ list: TEACHERS.slice(0, 12) }),
    testBanner(),
    faq.html,
    blogSection(),
    ctaSection({ ctx: 'Навчання у Дніпрі (офлайн)', type: 'dnipro-final', title: 'Запишіться на безкоштовне вступне заняття', lead: 'Методист визначить рівень за CEFR, порадить курс і формат — офлайн у Дніпрі чи online. Розклад груп підберемо після заняття.' }),
  ].join('\n');
  return { body, schema: [faq.schema, crumbSchema([['english-in-dnipro/', 'Навчання у Дніпрі']])] };
}

export default [
  { path: 'english-in-dnipro/', title: 'Курси англійської у Дніпрі — 4 школи офлайн та online | EnglisHouse', description: 'Курси англійської мови в Дніпрі для дорослих, школярів і дітей від 3 років: 4 школи на Правому та Лівому березі, міні-групи 2–4, групи 5–7 та індивідуальні уроки. Безкоштовне вступне заняття.', render: dnipro },
  ...Object.values(REGIONS).map((c) => ({ path: c.path, title: c.title, description: c.description, render: () => abroad(c) })),
];
