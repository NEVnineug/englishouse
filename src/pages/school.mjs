import { u, icon, arrow, img, ctaBtn, roofSvg, uid, esc } from '../lib/core.mjs';
import { pageHero, sectionHead, teachersSection, faqSection, stepsSection, ctaSection, featGrid, blogSection, faqFor, crumbSchema, crumbs } from '../lib/components.mjs';
import { SITE, STATS } from '../data/site.mjs';

// ---------- /about-us/ ----------
const TIMELINE = [
  ['2004', '1 школа', 'school-1', ['1 вересня 2004 року відкрилася перша школа в одному зі спальних районів Дніпра — щоб англійську могли вивчати не лише жителі центру.']],
  ['2006', '2 школи', null, ['Відкриття 2-ї школи в Дніпрі', 'Методика таблиць для роботи з граматикою', 'Розвиваючі методики Глена Домана і Марії Монтессорі для дошкільнят']],
  ['2009', '3 школи', null, ['Відкриття 3-ї школи в Дніпрі', 'Старт курсів з носіями мови — Native Speaker', 'Формування навчального англомовного простору English Everywhere']],
  ['2011', '4 школи', 'school-2', ['Відкриття 4-ї школи в Дніпрі', 'Перехід на стандарти навчання CEFR', 'Початок роботи з міжнародними іспитами Cambridge Exams']],
  ['2013', '6 шкіл', null, ['Ще 2 школи в Дніпрі — найбільша мережа англійських шкіл у місті', 'Старт програми «Англійська в дитячих садах»']],
  ['2016', '7 шкіл', 'school-3', ['Відкриваємо 7-му школу в Дніпрі', 'EnglisHouse отримує звання офіційного сертифікованого центру з підготовки до Cambridge Exams']],
  ['2020', '8 шкіл', 'school-4', ['Початок роботи online по всій Україні та запуск навчальної online-платформи', '8 шкіл навчають щомісяця понад 2000 студентів', 'Понад 100 малюків вивчають англійську в садах з нами', '2 рази на рік студенти виїжджають на навчання в англомовні країни']],
  ['2021', 'Навчання', null, ['Розвиток online-напряму EnglisHouse Online School', 'Запуск English City Camp у період канікул']],
  ['2022', 'Нові країни', 'online-world', ['Онлайн-навчання у Польщі та країнах ЄС', 'Благодійні Speaking Club з викладачами з USA', 'Розвиток YouTube-каналу']],
  ['2023', 'Digital', 'digital-book', ['Google Classroom для адаптації навчальних матеріалів для дітей', `Власний Telegram-канал <a class="link" href="${SITE.telegramChannel}" target="_blank" rel="noopener">«Англійська для українців»</a>`, 'Сучасні digital-підручники з інтеграцією онлайн-ресурсів']],
  ['2024', 'Дизайн для дітей', 'kids-it-history', ['Онлайн-навчання тепер по всьому світу', 'Нові IT-курси для дітей: digital-дизайн у поєднанні з англійською', 'Офлайн: тематичні movie/speaking clubs, workshops та івенти']],
  ['2025', 'Teach Hub', 'teach-hub', ['Навчальний центр для викладачів Teach Hub: курси TKT, CPE, CAE, FCE, тренінги та воркшопи', 'Окреме Telegram-ком’юніті для викладачів', 'Розробка динамічного розмовного курсу']],
];
const VALUES = [['Energy', 'Our lessons fill students with energy'], ['Team', 'We all want you to succeed'], ['Creativity', 'Interesting and effective lessons'], ['Responsibility', 'We are responsible for your knowledge'], ['Result', 'Your knowledge is our achievement']];

function aboutPage() {
  const tlHtml = TIMELINE.map(([y, tag, im, items], i) => {
    const links = y === '2024' ? items.map((x) => x.replace('Нові IT-курси для дітей', `<a class="link" href="${u('it-courses-online/')}">Нові IT-курси для дітей</a>`)) : items;
    return `<li class="tl rv"><div class="tl__year">${y}</div><div class="tl__body${im ? ' tl__body--img' : ''}"><div><span class="chip chip--orange">${tag}</span><ul class="mt-1">${links.map((x) => `<li>${x}</li>`).join('')}</ul></div>${im ? `<div class="tl__img">${img(im, '')}</div>` : ''}</div></li>`;
  }).join('');
  const body = [
    pageHero({
      crumbs: [['about-us/', 'Про школу']], eyebrow: 'About us · since 2004',
      title: 'Школа англійської для українців <span class="hl">по всьому світу</span>',
      lead: 'Онлайн-курси для українців по всьому світу та 4 школи в Україні. Наша місія — бути найкращим освітнім простором для вивчення англійської мови для українців.',
      facts: [['award', 'Офіційний центр підготовки Cambridge'], ['pin', '4 школи в Дніпрі'], ['globe', 'Онлайн по всьому світу']],
      image: 'meeting', imageAlt: 'Урок англійської в EnglisHouse', card: true, ctx: 'Про школу', type: 'about-hero', secondary: { href: '#history', label: 'Наша історія' },
    }),
    `<section class="section section--dark section--tight"><div class="container">
      <h2 class="h2 center" style="margin-bottom:2.5rem">Допомагаємо заговорити англійською <span class="en" style="color:var(--sun)">since 2004</span></h2>
      <div class="stats stats--6">
        <div class="stat rv"><b data-count="14500">${STATS.students}</b><span>студентів speak English</span></div>
        <div class="stat rv"><b data-count="320">${STATS.cambridge}</b><span>студентів склали Cambridge Exams</span></div>
        <div class="stat rv"><b>${STATS.schools}</b><span>школи в Україні</span></div>
        <div class="stat rv"><b data-count="2000">${STATS.monthly}</b><span>студентів щомісяця навчаються в школі</span></div>
        <div class="stat rv"><b>1 із 5</b><span>учнів привів на заняття батьків</span></div>
        <div class="stat rv"><b data-count="1067">${STATS.platform}</b><span>студентів на онлайн-платформі</span></div>
      </div>
    </div></section>`,
    `<section class="section section--ink"><div class="container">
      ${sectionHead({ eyebrow: 'Our values', title: 'Наші принципи', lead: 'П’ять слів, на яких тримається кожен урок EnglisHouse.', split: true })}
      <div class="values values--5">${VALUES.map(([t, d], i) => `<div class="value rv" style="--d:${i * 0.05}s" lang="en"><b>${t}.</b><span>${d}</span></div>`).join('')}
    </div></section>`,
    `<section class="section section--cream" id="history"><div class="container">
      ${sectionHead({ eyebrow: 'Our story', title: 'Історія розвитку EnglisHouse', lead: 'Від однієї школи у спальному районі Дніпра — до онлайн-навчання для українців по всьому світу.', split: true })}
      <ol class="timeline">${tlHtml}</ol>
    </div></section>`,
    teachersSection({ pick: 10 }),
    blogSection(),
    ctaSection({ ctx: 'Про школу', type: 'about-final' }),
  ].join('\n');
  return { body, schema: [crumbSchema([['about-us/', 'Про школу']])] };
}

// ---------- /contacts/ ----------
const MAP = (lat, lng) => `https://www.google.com/maps?q=${lat},${lng}`;
function contactsPage() {
  const faq = faqSection(faqFor('contacts'), { cream: true });
  const school = (tag, addr, email, ll) => `<article class="school rv"><span class="school__tag">${tag}</span><h3>${addr}</h3><p><a href="${SITE.phoneHref}">${icon('phone')} ${SITE.phone}</a></p><p><a href="mailto:${email}">${icon('mail')} ${email}</a></p>${ll ? `<a class="link" href="${MAP(...ll)}" target="_blank" rel="noopener">${icon('pin')} Відкрити на карті ${arrow()}</a>` : ''}</article>`;
  const body = [
    `<section class="phero phero--slim"><div class="container">${crumbs([['contacts/', 'Контакти']])}
      <div class="contacts-hero">
        <div class="stack" style="--stack:1.1rem"><p class="eyebrow">Contacts</p><h1 class="h1">Контакти та наші школи</h1><p class="lead">Телефонуйте з усіх питань щодня з 9:00 до 19:00 або напишіть — менеджер відповість і допоможе з вибором курсу.</p>
          <div class="actions">${ctaBtn('Записатися на демо-урок', { ctx: 'Контакти', type: 'contacts-hero' }, 'btn btn--primary btn--lg')}</div></div>
        <div class="contact-cards">
          <a class="ccard" href="${SITE.phoneHref}"><span class="ccard__ico">${icon('phone')}</span><span><b>${SITE.phone}</b><small>Україна · з 9:00 до 19:00</small></span></a>
          <a class="ccard" href="${SITE.phonePlHref}"><span class="ccard__ico">${icon('phone')}</span><span><b>${SITE.phonePl}</b><small>Польща</small></span></a>
          <a class="ccard" href="${SITE.telegramBot}" target="_blank" rel="noopener"><span class="ccard__ico">${icon('telegram')}</span><span><b>Telegram</b><small>Написати менеджеру</small></span></a>
          <a class="ccard" href="mailto:${SITE.email}"><span class="ccard__ico">${icon('mail')}</span><span><b>${SITE.email}</b><small>Email</small></span></a>
        </div>
      </div>
    </div></section>`,
    `<section class="section"><div class="container">
      ${sectionHead({ eyebrow: 'Locations', title: 'Де ми навчаємо' })}
      <div class="loc-grid">
        <div class="loc loc--online rv"><span class="tile__ico">${icon('globe')}</span><h3 class="h3">Online</h3><p>По всьому світу — заняття в Zoom з 9:00 до 21:00 за київським часом, 7 днів на тиждень.</p><p><a href="mailto:${SITE.email}">${SITE.email}</a></p></div>
        <div class="loc loc--pl rv"><span class="tile__ico">${icon('pin')}</span><h3 class="h3">Польща</h3><p>Працюємо у Польщі — онлайн-навчання з оплатою в злотих.</p><p><a href="${SITE.phonePlHref}">${SITE.phonePl}</a> · <a class="link" href="${u('online-in-poland/')}">Детальніше</a></p></div>
      </div>
      <h3 class="h3 mt-4" style="margin-bottom:1rem">Дніпро — 4 школи офлайн</h3>
      <div class="schools">
        ${school('Правий берег', 'просп. Лесі Українки, 47', 'pushkin@englishouse.com.ua', [48.46622211869791, 35.023412988113414])}
        ${school('Лівий берег', 'пров. Крушельницької, 4', 'left1@englishouse.com.ua', [48.52391102484212, 35.033448124220264])}
        ${school('Лівий берег', 'вул. Теплична, 27С', 'left2@englishouse.com.ua', [48.53134240421718, 35.08123271924896])}
        ${school('Лівий берег', 'вул. Б. Хмельницького, 4', 'kalinovaya@englishouse.com.ua', [48.50530496940122, 35.0762048056656])}
      </div>
      <p class="price-note mt-3">${icon('info')}<span>З умовами навчання можна ознайомитися на сторінці <a class="link" href="${u('terms-of-service/')}">«Умови надання послуг»</a>.</span></p>
    </div></section>`,
    faq.html,
    ctaSection({ ctx: 'Контакти', type: 'contacts-final' }),
  ].join('\n');
  const org = { '@context': 'https://schema.org', '@type': 'EducationalOrganization', name: 'EnglisHouse', url: SITE.url, telephone: '+380675399149', email: SITE.email, address: ['просп. Лесі Українки, 47', 'пров. Крушельницької, 4', 'вул. Теплична, 27С', 'вул. Б. Хмельницького, 4'].map((a) => ({ '@type': 'PostalAddress', streetAddress: a, addressLocality: 'Дніпро', addressCountry: 'UA' })) };
  return { body, schema: [faq.schema, org, crumbSchema([['contacts/', 'Контакти']])] };
}

// ---------- /gift/ ----------
function giftPage() {
  const faq = faqSection(faqFor('gift'), { cream: true, title: 'Питання про сертифікат' });
  const L = { ctx: 'Подарунковий сертифікат', type: 'gift', title: 'Замовити подарунковий сертифікат' };
  const body = [
    pageHero({
      crumbs: [['gift/', 'Подарунковий сертифікат']], eyebrow: 'Знання у подарунок 🎁',
      title: 'Подарунковий сертифікат на уроки <span class="hl">англійської</span>',
      lead: 'Універсальний подарунок для будь-якої людини: можливість розвиватися та вдосконалюватися. Сума і формат навчання — на ваш вибір.',
      bullets: ['Надішлемо сертифікат на пошту одержувачу або вам — у будь-який месенджер', 'Діє 6 місяців з дати, вказаної на сертифікаті', 'Безкоштовний вступний урок з методистом — додатково до пакета'],
      image: 'gift-santa', imageAlt: 'Подарунок з англійською',
      ctx: L.ctx, type: 'gift-hero', ctaLabel: 'Замовити сертифікат', ctaTitle: L.title, secondary: { href: '#start', label: 'Як це працює' },
    }),
    `<section class="section"><div class="container">${sectionHead({ eyebrow: 'Why', title: 'Чому варто подарувати навчання в EnglisHouse', split: true, lead: 'Сертифікат можна використати на будь-який наш онлайн-курс — для дорослих, школярів чи малюків.' })}${featGrid([['award', 'Сертифікований центр by Cambridge English'], ['chart', 'Навчання за міжнародною системою CEFR'], ['users', 'Кваліфіковані та привітні викладачі'], ['globe', 'Навчаємо online по всьому світу'], ['laptop', 'Ефективна online-платформа для тренувань']].map(([i, t]) => [i, t, '']))}</div></section>`,
    stepsSection({ eyebrow: 'How to buy', title: 'Як купити подарунковий сертифікат', cream: true, cta: false,
      lead: 'Залиште контакти — менеджер зв’яжеться з вами, допоможе визначитися з курсом, форматом навчання і сумою подарунка та уточнить усі деталі.',
      steps: [['Натисніть «Замовити»', 'І залиште контакти, щоб менеджер зв’язався з вами якнайшвидше.'], ['Оберіть суму і формат', 'Курс, формат навчання та суму сертифіката визначимо разом.'], ['Оплатіть через сайт', 'Онлайн-оплата карткою, Google Pay або Apple Pay.'], ['Радуйте близьких', 'Надішлемо сертифікат на пошту або в месенджер — і вперед в англійську атмосферу!']] })
      .replace('</ol>', `</ol><div class="actions mt-4">${ctaBtn('Замовити сертифікат', L, 'btn btn--primary btn--lg')}</div>`),
    faq.html,
    ctaSection({ ctx: 'Подарунковий сертифікат', type: 'gift-final', title: 'Замовте подарунковий сертифікат', lead: 'Залиште контакти — менеджер допоможе обрати курс, формат і суму подарунка та надішле сертифікат у зручний спосіб.' }),
  ].join('\n');
  return { body, schema: [faq.schema, crumbSchema([['gift/', 'Подарунковий сертифікат']])] };
}

export default [
  { path: 'about-us/', title: 'Про школу EnglisHouse — англійська з 2004 року', description: 'EnglisHouse — школа англійської для українців по всьому світу: онлайн-курси та 4 школи в Дніпрі. 14 500 студентів, офіційний центр підготовки до Cambridge Exams, історія з 2004 року.', render: aboutPage },
  { path: 'contacts/', title: 'Контакти EnglisHouse — онлайн, Дніпро, Польща', description: 'Контакти школи англійської EnglisHouse: +38 (067) 539 91 49 з 9:00 до 19:00, Telegram, email. 4 школи в Дніпрі, онлайн-навчання по всьому світу, Польща +48 888 113 010.', render: contactsPage },
  { path: 'gift/', title: 'Подарунковий сертифікат на уроки англійської | EnglisHouse', description: 'Подаруйте навчання англійської: сертифікат на будь-який онлайн-курс EnglisHouse. Сума і формат — на ваш вибір, діє 6 місяців, надсилаємо на пошту або в месенджер.', render: giftPage },
];
