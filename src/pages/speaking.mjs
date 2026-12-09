import { u, icon, img, ctaBtn, esc } from '../lib/core.mjs';
import { pageHero, sectionHead, priceBlock, discountCard, teachersSection, faqSection, stepsSection, ctaSection, featGrid, moreSection, faqFor, crumbSchema, TEACHERS } from '../lib/components.mjs';

// Content from englishouse.ua: dynamic-speaking-english-course-online-adults / -children, speaking-english-summer-course-adults.
const TOPICS = (work) => ['Їжа та улюблені страви', 'Хобі та вільний час', 'Щоденне життя', work, 'Популярні серіали та фільми', 'Музика та улюблені виконавці', 'Соцмережі та блогери', 'Мода і стиль', 'Сучасні тренди', 'Спілкування та стосунки', 'Мрії, плани та цілі'];
const VOCAB = ['Сталі вирази та фразові дієслова', 'Розмовні фрази та живі діалоги', 'Сленг і актуальні мовні тренди', 'Висловлення думки та емоцій', 'Лексика для побутового та повсякденного спілкування', 'Питальні та ввічливі конструкції', 'Варіанти відповіді, перефразування та реакції'];
const SKILLS = ['Подолати мовний бар’єр та страх говорити англійською', 'Розвинути усне мовлення в побутових та життєвих ситуаціях', 'Активізувати словниковий запас через розмовні теми', 'Поліпшити вимову та інтонацію завдяки постійній практиці'];

const A = {
  path: 'dynamic-speaking-english-course-online-adults/',
  title: 'Розмовний курс англійської онлайн для дорослих — speaking-інтенсив | EnglisHouse',
  description: 'Динамічний розмовний курс «Заговори 100% англійською» для дорослих: заняття по 30 хвилин, 100% розмовна практика, індивідуально з викладачем або носієм мови. Від 11 $ за заняття.',
  crumb: 'Speaking-курс для дорослих',
  eyebrow: 'Speaking-курс · для дорослих',
  h1: 'Динамічний розмовний курс англійської <span class="hl">для дорослих</span>',
  lead: 'Інтенсивний speaking-курс з фокусом на усне мовлення — для тих, хто хоче не вчити, а використовувати англійську.',
  bullets: ['Короткі динамічні заняття по 30 хвилин — баланс між навчанням і відпочинком', '100% розмовна практика: усі заняття сфокусовані на говорінні', 'Активне використання мови з першої хвилини уроку'],
  image: 'speaking', who: 'adult', ctx: 'Speaking-курс для дорослих', priceKey: 'speakA',
  whyText: 'Курс «Заговори 100% англійською» підходить тим, хто давно хотів заговорити англійською, але не наважувався. Розмовний інтенсив онлайн — ідеальний старт без стресу.',
  stat: 'Курс дозволяє впевнено розмовляти на різні теми — від професійних до повсякденних.',
  topics: TOPICS('Робота та навчання'),
  outTitle: 'Після курсу ви зможете', outTag: 'У житті та роботі',
  outcomes: ['Вільно та без сорому реагувати на прості запитання й підтримувати бесіду на повсякденні теми', 'Покращена вимова, природніша інтонація та швидша реакція на англійську', 'Понад 20 тем відпрацьовано у форматі живої розмови', 'Мовна впевненість — ви більше не уникаєте говоріння англійською', 'Відчутний прорив у розумінні та говорінні — міцний старт для наступного рівня'],
  startText: 'Хочете приєднатися до розмовного інтенсиву, але не знаєте, який формат підійде, скільки разів на тиждень займатися і як довго до рівня «Розмовляю вільно»? Досвідчений методист чекає вас на безкоштовному демо-уроці: обговоримо цілі, терміни та ефективний формат саме для вас.',
  more: [['online-for-adults/', 'teach-hub', 'Англійська для дорослих', 'Загальний курс від A0 до C1'], ['dynamic-speaking-english-course-online-children/', 'speaking-kids', 'Speaking-курс для дітей', 'Для дітей 7–16 років'], ['preparation-for-evi-in-english-online/', 'exam-evi', 'Підготовка до ЄВІ', 'Для вступу в магістратуру'], ['gift/', 'gift', 'Подарунковий сертифікат', 'Знання у подарунок']],
};

const K = {
  ...A,
  path: 'dynamic-speaking-english-course-online-children/',
  title: 'Розмовний курс англійської онлайн для дітей 7–16 років | EnglisHouse',
  description: 'Динамічний розмовний курс англійської для дітей і школярів 7–16 років: заняття по 30 хвилин, 100% розмовна практика, ігри та інтерактив. Індивідуально з викладачем або носієм мови. Від 11 $.',
  crumb: 'Speaking-курс для дітей',
  eyebrow: 'Speaking-курс · для дітей 7–16 років',
  h1: 'Динамічний розмовний курс англійської <span class="hl">для дітей</span>',
  lead: 'Інтенсивний speaking-курс для дітей 7–16 років з фокусом на усне мовлення — для тих, хто хоче не вчити, а використовувати англійську.',
  image: 'speaking-kids', who: 'kid711', ctx: 'Speaking-курс для дітей', priceKey: 'speakK',
  whyText: 'Курс «Заговори 100% англійською» — для школярів, які хочуть вивчати англійську через ігри, інтерактив і близькі теми з повсякденного життя, щоб вільно спілкуватися.',
  stat: 'Курс дозволяє дитині впевнено розмовляти на різні теми — від шкільних до повсякденних.',
  topics: TOPICS('Навчання'),
  outTitle: 'Після курсу дитина зможе', outTag: 'У житті та у школі',
  outcomes: ['Вільно та без сорому реагувати на прості запитання й підтримувати бесіду на повсякденні теми', 'Мати покращену вимову, природнішу інтонацію та швидшу реакцію на англійську', 'Відпрацювати понад 20 тем у форматі живої розмови', 'Бути впевненою: студенти більше не уникають говоріння англійською', 'Відчути прорив у розумінні та говорінні — міцний старт для наступного рівня'],
  startText: 'Не знаєте, який формат підійде дитині, скільки разів на тиждень займатися, щоб відчути результат, і як довго до «розмовляю англійською вільно»? Методист чекає вас на безкоштовному демо-уроці: обговоримо цілі, терміни й ефективний формат саме для вашої дитини.',
  more: [['online-for-schoolchildren/', 'teens-hi', 'Англійська для школярів', 'Від Starters до C1, НМТ та Cambridge'], ['online-for-children/', 'kids-ball', 'Англійська для малюків', 'Ігрові заняття від 3 років'], ['it-courses-online/', 'it-teens', 'IT-курс + English', 'Дизайн у Canva для 8–14 років'], ['dynamic-speaking-english-course-online-adults/', 'speaking', 'Speaking для батьків', 'Розмовний курс для дорослих']],
};

const SUMMER = {
  ...A,
  path: 'speaking-english-summer-course-adults/',
  canonical: A.path,
  title: 'Розмовний літній курс англійської онлайн для дорослих | EnglisHouse',
  description: 'Розмовний курс «Заговори 100% англійською» для дорослих: заняття по 30 хвилин, 100% розмовна практика, індивідуально від 350 грн за заняття. Безкоштовний демо-урок.',
  crumb: 'Розмовний літній курс',
  h1: 'Розмовний курс англійської <span class="hl">для дорослих</span>',
  bullets: ['Індивідуально від 350 грн за заняття', ...A.bullets],
};

function render(c) {
  const faq = faqSection(faqFor(c.path.replace('/', '')), { cream: true });
  const hero = pageHero({
    crumbs: [[c.path, c.crumb]], eyebrow: c.eyebrow, title: c.h1, lead: c.lead, bullets: c.bullets, price: '11 $',
    facts: [['clock', '30 хвилин'], ['mic', '100% розмовна практика'], ['user', 'З викладачем або носієм мови']],
    image: c.image, imageAlt: 'Ілюстрація: розмовна практика англійською', card: true, who: c.who, ctx: c.ctx, type: 'speak-hero', secondary: { href: '#prices', label: 'Ціни' },
  });
  const feature = `<section class="section section--dark" id="course"><div class="container">
    <div class="split split--even" style="align-items:center">
      <div class="stack" style="--stack:1.25rem">
        <p class="eyebrow">Особливості курсу</p>
        <h2 class="h2">«Заговори <span class="en" style="color:var(--sun)">100%</span> англійською»</h2>
        <p class="lead">На курсі ви зможете:</p>
        <ul class="checks">${SKILLS.map((s) => `<li>${s}</li>`).join('')}</ul>
      </div>
      <div class="big-stat rv"><b>100%</b><span>розмовна практика</span><p>${c.stat}</p>${ctaBtn('Спробувати безкоштовно', { who: c.who, ctx: c.ctx, type: 'speak-feature' }, 'btn btn--primary')}</div>
    </div>
  </div></section>`;
  const why = `<section class="section" id="why"><div class="container">${sectionHead({ eyebrow: 'Why EnglisHouse', title: 'Чому варто вчитися у нас', lead: c.whyText, split: true })}${featGrid([['award', 'Сертифікований центр by Cambridge English'], ['chart', 'Навчання за міжнародною системою CEFR'], ['clock', 'Інтенсивні 30-хвилинні уроки онлайн у будь-якому зручному місці'], ['globe', 'Гнучкий графік та навчання online по всьому світу'], ['laptop', 'Ефективна online-платформа для тренувань']].map(([i, t]) => [i, t, '']))}</div></section>`;
  const prices = `<section class="section section--cream" id="prices"><div class="container">
    ${sectionHead({ eyebrow: 'Prices', title: 'Вартість розмовного курсу', lead: 'Індивідуальні заняття по 30 хвилин. Оплата пакетами по 5 або 10 занять — карткою, Google Pay або Apple Pay.', split: true })}
    <div class="price-layout"><div class="stack" style="--stack:1rem">${priceBlock(c.priceKey).replace('class="prices"', 'class="prices prices--2"')}<p class="price-note">${icon('info')}<span>Усі ціни школи — на сторінці <a class="link" href="${u('price/')}">Ціни</a>.</span></p></div>${discountCard()}</div>
  </div></section>`;
  const program = `<section class="section" id="program"><div class="container">
    ${sectionHead({ eyebrow: 'Program', title: 'Програма курсу «Заговори 100% англійською»', lead: 'Теми, які хочеться обговорювати, і лексика, яка знадобиться в живій розмові.', split: true })}
    <div class="split split--even" style="align-items:start">
      <div class="frame frame--green stack rv" style="--stack:1rem"><h3 class="h3">Теми, що вивчаються</h3><div class="topic-cloud">${c.topics.map((t) => `<span>${t}</span>`).join('')}</div></div>
      <div class="frame frame--sun stack rv" style="--stack:1rem;--d:.08s"><h3 class="h3">Лексика</h3><div class="topic-cloud">${VOCAB.map((t) => `<span>${t}</span>`).join('')}</div></div>
    </div>
  </div></section>`;
  const outcomes = `<section class="section section--cream" id="result"><div class="container">
    ${sectionHead({ eyebrow: c.outTag, title: c.outTitle })}
    <ol class="outcomes">${c.outcomes.map((o, i) => `<li class="rv" style="--d:${i * 0.05}s"><span>0${i + 1}</span><p>${o}</p></li>`).join('')}</ol>
  </div></section>`;
  const body = [
    hero, feature, why, prices, program, outcomes,
    stepsSection({ eyebrow: 'How to start', title: 'Як почати навчатися', lead: c.startText, steps: [['Запис на демо-урок', 'Залиште заявку на сайті, в Telegram або за телефоном.'], ['Безкоштовний демо-урок', 'Знайомство з методистом, рівень і цілі.'], ['Оптимальний формат', 'З викладачем чи носієм мови, зручний розклад.'], ['Поринайте в англійську', 'Оплатіть пакет — і говоріть з першого уроку.']] }),
    teachersSection({ list: TEACHERS.filter((t) => t.courses.includes('Розмовна англійська')).slice(0, 12) }),
    faq.html,
    moreSection(c.more, { title: 'Вам також може підійти' }),
    ctaSection({ who: c.who, ctx: c.ctx, type: 'speak-final', title: 'Заговоріть англійською — почніть з безкоштовного демо-уроку' }),
  ].join('\n');
  return { body, schema: [faq.schema, crumbSchema([[c.path, c.crumb]])] };
}

export default [A, K, SUMMER].map((c) => ({ path: c.path, title: c.title, description: c.description, canonical: c.canonical, render: () => render(c) }));
