import { readFileSync } from 'node:fs';
import { u, icon, arrow, img, ctaBtn, uid, esc } from '../lib/core.mjs';
import { pageHero, sectionHead, priceCard, discountCard, teachersSection, faqSection, stagesTabs, testBanner, examsGrid, ctaSection, weightsBar, faqFor, crumbSchema, TEACHERS } from '../lib/components.mjs';
import { NAV } from '../data/site.mjs';

const EX = JSON.parse(readFileSync(new URL('../data/exams.json', import.meta.url)));

const G = (price, pop = true) => ({ kind: 'group', name: 'Міні-група з викладачем', sub: 'Пакет 5/10 занять', price, people: '2–4 особи', dur: '60 хв', pop });
const I = (price) => ({ kind: 'ind', name: 'Індивідуально з викладачем', sub: 'Пакет 5/10 занять', price, people: '1 студент', dur: '60 хв' });

// Per-exam meta. Prices are exactly as on the original pages.
const META = {
  cae: { code: 'CAE', name: 'C1 Advanced', level: 'C1', who: 'adult', cambridge: true, img: 'exam-cae', teach: 'Підготовка до іспитів Cambridge Exams', prices: [['Вартість навчання', [G('15'), I('16')]]], short: 'Підготовка до CAE' },
  fce: { code: 'FCE', name: 'B2 First', level: 'B2', who: 'teen', cambridge: true, img: 'exam-fce', teach: 'Підготовка до іспитів Cambridge Exams', prices: [['Вартість навчання', [G('15'), I('16')]]], short: 'Підготовка до FCE' },
  pet: { code: 'PET', name: 'B1 Preliminary', level: 'B1', who: 'teen', cambridge: true, img: 'exam-pet', teach: 'Підготовка до іспитів Cambridge Exams', prices: [['Вартість навчання', [G('15'), I('16')]]], short: 'Підготовка до PET' },
  ket: { code: 'KET', name: 'A2 Key', level: 'A2', who: 'teen', cambridge: true, img: 'exam-ket', teach: 'Підготовка до іспитів Cambridge Exams', prices: [['Вартість навчання', [G('15'), I('16')]]], short: 'Підготовка до KET' },
  yle: { code: 'YLE', name: 'Starters · Movers · Flyers', level: 'Pre-A1–A2', who: 'kid711', cambridge: true, img: 'exam-yle', teach: 'Підготовка до іспитів Cambridge Exams', prices: [['Вартість навчання', [G('15'), I('16')]]], short: 'Підготовка до YLE' },
  nmt: { code: 'НМТ', name: 'Національний мультитест', level: '200 балів', who: 'teen', img: 'exam-nmt', teach: 'Підготовка до ЗНО/НМТ', prices: [['Вартість навчання', [G('15'), I('16')]]], short: 'Підготовка до НМТ (ЗНО)', score: true },
  evi: { code: 'ЄВІ', name: 'Єдиний вступний іспит', level: 'Магістратура', who: 'adult', img: 'exam-evi', teach: 'Курс ЄВІ для магістрів та аспірантів', prices: [['Вартість навчання', [G('15'), I('18')]]], short: 'Підготовка до ЄВІ', score: true },
  det: { code: 'DET', name: 'Duolingo English Test', level: 'Online', who: 'adult', img: 'exam-det', teach: null, prices: [['Для школярів', [G('15'), I('16')], 'teen'], ['Для дорослих', [G('15'), I('18')], 'adult']], short: 'Підготовка до DET' },
};

const WHY_ICONS = ['award', 'users', 'target', 'test'];

function splitList(arr) {
  // ["Intro sentence", "Label:", "item", "item", "Closing sentence."] -> {intro, label, items, outro}
  const i = arr.findIndex((x) => x.trim().endsWith(':'));
  if (i < 0) return { intro: arr.filter((x) => /[.!?]$/.test(x)), label: '', items: arr.filter((x) => !/[.!?]$/.test(x)), outro: [] };
  const intro = arr.slice(0, i);
  const rest = arr.slice(i + 1);
  const items = rest.filter((x) => !/^(Ми |Цей курс|У нашій школі)/.test(x));
  const outro = rest.filter((x) => /^(Ми |Цей курс|У нашій школі)/.test(x));
  return { intro, label: arr[i], items, outro };
}

function howTabs(e) {
  return stagesTabs(e.how.tabs.map((t, i) => [t, `${(e.how.groups[i] || []).map((p) => `<p>${esc(p)}</p>`).join('')}${i === 0 ? `<div class="actions mt-1">${ctaBtn('Записатися на демо-урок', { type: 'exam-how', ctx: e._m.short }, 'btn btn--primary')}</div>` : ''}${i === 2 ? `<p class="mt-1"><a class="link" href="${u('test/')}">${icon('test')} Пройти тест рівня онлайн ${arrow()}</a></p>` : ''}`]), { label: 'Етапи підготовки' });
}

function page(key) {
  const e = EX[key];
  const m = META[key];
  e._m = m;
  const lead = splitList(e.lead);
  const feat = splitList(e.features);
  const other = NAV.courses.exams.filter((x) => x.code !== m.code);
  const teachers = m.teach ? TEACHERS.filter((t) => t.courses.includes(m.teach)) : TEACHERS;
  const tl = (teachers.length >= 4 ? teachers : TEACHERS).slice(0, 12);
  const faq = faqSection(faqFor(e.slug), { cream: true, title: `Питання про ${m.short.replace('Підготовка до ', '')}` });
  const minPrice = Math.min(...m.prices.flatMap(([, ps]) => ps.map((p) => +p.price)));
  const facts = [['clock', '60 хв заняття'], ['users', 'Міні-група 2–4 або індивідуально'], ['video', 'Онлайн у Zoom']];
  if (m.cambridge) facts.push(['award', 'Офіційний центр підготовки Cambridge']);
  if (m.score) facts.unshift(['chart', 'Середній бал студентів 185+']);

  const hero = pageHero({
    crumbs: [['index.html#exams', 'Підготовка до іспитів'], [e.slug + '/', m.short]],
    eyebrow: `${m.code} · ${m.name}`,
    title: e.h1.replace(' онлайн', ' <span class="hl">онлайн</span>'),
    lead: lead.intro.join(' '),
    bullets: lead.items.slice(0, 5),
    price: `${minPrice} $`,
    facts: facts.slice(0, 4),
    image: m.img,
    card: true,
    imageAlt: `Ілюстрація: підготовка до ${m.code}`,
    who: m.who,
    ctx: m.short,
    type: 'exam-hero',
    secondary: { href: '#prices', label: 'Ціни' },
  });

  const why = e.why.length ? `<section class="section section--tight"><div class="container"><ul class="whys" role="list">${e.why.map((w, i) => `<li class="whys__item rv" style="--d:${i * 0.06}s"><span class="tile__ico">${icon(WHY_ICONS[i % 4])}</span><span>${esc(w)}</span></li>`).join('')}</ul></div></section>` : '';

  const program = `<section class="section" id="program">
  <div class="container">
    <div class="split split--even" style="align-items:start">
      <div class="stack" style="--stack:1.1rem">
        <p class="eyebrow">Program</p>
        <h2 class="h2">${esc(e.headings[0].replace(/:\s*особливості$/, ''))}</h2>
        ${feat.intro.map((x) => `<p class="lead">${esc(x)}</p>`).join('')}
        ${feat.label ? `<p class="strong">${esc(feat.label)}</p>` : ''}
        <ul class="checks">${feat.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
        ${feat.outro.map((x) => `<p class="muted">${esc(x)}</p>`).join('')}
      </div>
      <div class="card stack rv" style="--stack:1.25rem">
        <h3 class="h3">${esc(e.weights_title && e.weights_title.length < 90 ? e.weights_title : 'Із чого складається програма')}</h3>
        ${weightsBar(e.weights)}
        ${e.outcomes.length ? `<div class="divider" style="margin-block:.5rem"></div><p class="strong">${esc(e.outcomes_intro)}</p><ul class="checks checks--sm">${e.outcomes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      </div>
    </div>
  </div>
</section>`;

  const topics = `<section class="section section--cream section--tight">
  <div class="container">
    <div class="split split--even" style="align-items:start">
      <div class="stack rv" style="--stack:1.1rem"><h2 class="h3">${esc(e.headings.find((h) => /^Теми/.test(h)) || 'Теми для вивчення')}</h2><div class="topic-cloud">${e.topics.map((t) => `<span>${esc(t)}</span>`).join('')}</div></div>
      <div class="stack rv" style="--stack:1.1rem;--d:.08s"><h2 class="h3">${esc(e.headings.find((h) => /^Грамат/.test(h)) || 'Граматичні теми')}</h2><div class="topic-cloud topic-cloud--en">${e.grammar.map((t) => `<span lang="${/[а-яіїєґ]/i.test(t) ? 'uk' : 'en'}">${esc(t)}</span>`).join('')}</div></div>
    </div>
  </div>
</section>`;

  const prices = `<section class="section" id="prices">
  <div class="container">
    ${sectionHead({ eyebrow: 'Prices', title: `Вартість підготовки до ${m.code}`, lead: 'Ціна за одне заняття вже з урахуванням знижки 10%. Оплата пакетами по 5 або 10 занять.', split: true })}
    <div class="price-layout">
      <div class="stack" style="--stack:1rem">${m.prices.map(([label, plans, who]) => `${m.prices.length > 1 ? `<h3 class="h3">${label}</h3>` : ''}<div class="prices prices--2">${plans.map((p) => priceCard(p, `${m.short}${m.prices.length > 1 ? ' · ' + label.toLowerCase() : ''}`, who || m.who)).join('')}</div>`).join('')}
      <p class="price-note">${icon('info')}<span>Точний формат, кількість занять на тиждень і термін підготовки методист порадить на безкоштовному демо-уроці.</span></p></div>
      ${discountCard()}
    </div>
  </div>
</section>`;

  const how = `<section class="section section--ink" id="how">
  <div class="container">
    <div class="split split--40" style="align-items:start">
      <div class="stack" style="--stack:1.25rem">
        <p class="eyebrow">How it works</p>
        <h2 class="h2">${esc(e.how_title)}</h2>
        ${e.start.map((x) => `<p class="lead">${esc(x)}</p>`).join('')}
        <ol class="mini-steps">${[...e.steps, `Поринь у підготовку до ${m.code === 'YLE' ? 'Cambridge YLE' : m.code}`].map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
      </div>
      ${howTabs(e)}
    </div>
  </div>
</section>`;

  const others = `<section class="section section--tight"><div class="container">${sectionHead({ eyebrow: 'Exams', title: 'Інші іспити, до яких ми готуємо' })}<div class="exams exams--compact">${other.map((x) => `<a class="exam-link rv" href="${u(x.href)}"><b>${x.code}</b><span>${x.label}</span>${icon('arrow-ur')}</a>`).join('')}</div></div></section>`;

  const body = [
    hero,
    why,
    program,
    topics,
    prices,
    how,
    teachersSection({ list: tl, title: m.cambridge ? 'Викладачі з досвідом Cambridge-підготовки' : 'Викладачі, які знають іспит зсередини' }),
    testBanner({ q: m.code === 'YLE' ? 'A1? A2?' : 'A1? B2?' }),
    faq.html,
    others,
    ctaSection({ title: `Почніть підготовку до ${m.code} з безкоштовного демо-уроку`, who: m.who, ctx: m.short, type: 'exam-final', lead: 'Методист визначить ваш рівень, розповість про структуру іспиту та покаже, які навички потрібно підтягнути. Підберемо викладача, формат і розклад.' }),
  ].join('\n');
  return { body, schema: [faq.schema, crumbSchema([[e.slug + '/', m.short]])] };
}

export default Object.keys(EX).map((key) => ({
  path: EX[key].slug + '/',
  title: EX[key].title.split(',')[0].replace(/ — школа EnglisHouse$/, '') + ' | EnglisHouse',
  description: `${META[key].short} онлайн у школі EnglisHouse: програма під формат іспиту, пробні тести, досвідчені викладачі${META[key].cambridge ? ', офіційний центр підготовки Cambridge English' : ''}. Від 15 $ за заняття. Безкоштовний демо-урок.`,
  render: () => page(key),
}));
