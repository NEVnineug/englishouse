import { u, icon, arrow, img, ctaBtn, esc } from '../lib/core.mjs';
import { pageHero, sectionHead, priceBlock, discountCard, stagesTabs, teachersSection, faqSection, testBanner, ctaSection, featGrid, levelsLadder, moreSection, faqFor, crumbSchema, TEACHERS } from '../lib/components.mjs';
import { PRICES } from '../data/site.mjs';

// Content of all three pages is taken from englishouse.ua (online-for-adults / -schoolchildren / -children).
const LEVELS = [['A0', 'Starter'], ['A1', 'Elementary'], ['A2', 'Pre-Intermediate'], ['B1', 'Intermediate'], ['B2', 'Upper-Intermediate'], ['C1', 'Advanced']];
const tabImg = (name) => `<div class="stages__img">${img(name, '')}</div>`;
const p = (t) => `<p>${t}</p>`;
const ul = (items) => `<ul class="checks checks--sm">${items.map((x) => `<li>${x}</li>`).join('')}</ul>`;

const PAGES = () => ({
  adults: {
    path: 'online-for-adults/',
    title: 'Курси англійської для дорослих онлайн — EnglisHouse',
    description: 'Онлайн-курси англійської для дорослих у школі EnglisHouse: міні-група 2–4 особи, індивідуально або з носієм мови. Від A0 до C1, підготовка до ЄВІ та DET. Від 13 $ за заняття. Безкоштовний демо-урок.',
    crumb: 'Для дорослих',
    eyebrow: 'Для дорослих · онлайн',
    h1: 'Курси англійської онлайн <span class="hl">для дорослих</span>',
    lead: 'Підвищуйте рівень англійської для навчання, роботи і подорожей. Навчаємо online по всьому світу!',
    bullets: ['Чіткий план на досягнення кожного рівня', 'Онлайн-платформа для тренувань і закріплення матеріалу', 'Гнучкий графік і вибір інтенсивності', 'Сучасні матеріали та онлайн-ресурси'],
    image: 'teach-hub', card: true, imageAlt: 'Доросла студентка на онлайн-уроці англійської',
    who: 'adult', ctx: 'Англійська для дорослих', priceKey: 'adults', from: '13 $',
    programs: { levels: LEVELS, extra: [['ЄВІ', 'Exam', 'preparation-for-evi-in-english-online/'], ['DET', 'Exam', 'duolingo-english-test-preparation-online/'], ['Speaking', 'Course', 'dynamic-speaking-english-course-online-adults/']] },
    whyText: 'Англійська для дорослих онлайн — це тисячі задоволених студентів, сертифіковані викладачі, власна онлайн-платформа для тренувань, ефективні методики та сотні додаткових digital-ресурсів.',
    why: [['award', 'Сертифікований центр by Cambridge English'], ['chart', 'Навчання за міжнародною системою CEFR'], ['home', 'Займайтеся онлайн у будь-якому зручному місці'], ['globe', 'Навчаємо online по всьому світу'], ['laptop', 'Ефективна online-платформа для тренувань']],
    priceTitle: 'Вартість навчання для дорослих',
    startText: 'Вирішили вивчати англійську онлайн, але не знаєте, який формат підійде, скільки разів на тиждень займатися і як довго до рівня «Вільно кажу»? Досвідчений методист чекає вас на безкоштовному першому уроці: обговоримо цілі, терміни та ефективний формат саме для вас.',
    steps: ['Подзвоніть або натисніть «Хочу вчитися»', 'Оберіть оптимальний формат навчання', 'Пройдіть перше безкоштовне заняття', 'Оплатіть пакет навчання', 'Пориньте в англійську атмосферу'],
    tabs: [
      ['Безкоштовний демо-урок', p('Результат навчання залежить від ваших очікувань і цілей, тож ефективна програма — важливий фактор успіху. На демо-уроці визначаємо точку старту (рівень на момент звернення), цілі й часові обмеження, враховуємо попередній досвід вивчення мови.') + p('Ви зможете протестувати онлайн-платформу для відпрацювання граматики і лексики з уроку та узгодити розклад, частоту і дату початку навчання.') + tabImg('free-lesson-2')],
      ['Вибір онлайн-курсу', p('Методист запропонує програму залежно від ваших цілей:') + ul(['<b>Розмовний курс</b> — якщо ви знаєте граматичні конструкції, але невпевнено використовуєте їх у розмові. Збільшує словниковий запас і покращує listening skills.', '<b>Граматичний курс</b> — якщо словниковий запас є, але ви використовуєте його хаотично, і співрозмовник швидше здогадується, що ви маєте на увазі.', 'Курси можна поєднувати — за бажанням і рівнем.', `<b>Підготовка до міжнародних іспитів</b> або <a class="link" href="${u('preparation-for-evi-in-english-online/')}">до ЄВІ</a> для вступу в магістратуру.`, '<b>Для співбесіди англійською</b> — онлайн-заняття з носієм мови.'])],
      ['Заняття з Native Speaker', p('Крім основних занять з локальним викладачем, студенти відвідують безкоштовні розмовні бонусні клуби онлайн. Для частішого й глибшого спілкування є курс розмовної англійської з носієм — індивідуально або в групі.') + p('Особливо рекомендуємо, якщо є конкретна мета: відрядження чи відпустка за кордоном, співбесіда в міжнародну компанію, участь у виставці, презентації чи конференції.') + tabImg('native')],
      ['Бонусні клуби', p('Щомісяця — безкоштовні розмовні онлайн-заняття для студентів: групова тематична зустріч, спілкування з носієм мови й повне занурення в англомовне середовище. Методист повідомить дату клубу згідно з графіком, виходячи з вашої програми і рівня.') + tabImg('clubs')],
      ['Сертифікат', p('Після проходження рівня та успішного тесту ви отримуєте сертифікат школи, що підтверджує рівень.') + p('EnglisHouse — офіційний сертифікований центр підготовки до міжнародних іспитів. У нас можна підготуватися і скласти Cambridge English: A2 Key (KET), B1 Preliminary (PET), B2 First (FCE), C1 Advanced (CAE). Сертифікати Cambridge не мають терміну давності — це перевага для стажування, програм обміну чи резюме в міжнародну компанію.') + tabImg('certificate')],
    ],
    more: [['online-for-schoolchildren/', 'teens-hi', 'Англійська для школярів', 'Від Starters до C1, НМТ та Cambridge'], ['online-for-children/', 'kids-ball', 'Англійська для малюків', 'Ігрові заняття для дітей від 3 років'], ['dynamic-speaking-english-course-online-adults/', 'speaking', 'Speaking-курс для дорослих', '30 хвилин, 100% розмовна практика'], ['preparation-for-evi-in-english-online/', 'exam-evi', 'Підготовка до ЄВІ', 'Для вступу в магістратуру']],
  },
  school: {
    path: 'online-for-schoolchildren/',
    title: 'Англійська для школярів онлайн — курси для дітей 7–17 років | EnglisHouse',
    description: 'Онлайн-курси англійської для школярів у EnglisHouse: від Pre A1 Starters до C1 Advanced, підготовка до НМТ (ЗНО) та Cambridge Exams. Міні-група, індивідуально або з носієм. Від 13 $ за заняття.',
    crumb: 'Для школярів',
    eyebrow: 'Для школярів · онлайн',
    h1: 'Курси англійської онлайн <span class="hl">для школярів</span>',
    lead: 'Хочеш бути успішним і вільно говорити англійською? Обирай зручний онлайн-формат і приступай до занять.',
    bullets: ['Комунікативний підхід у навчанні', 'Зручний графік занять', 'Інтерактивна англійська на власній платформі', 'Онлайн-програми та digital-ресурси на уроках'],
    image: 'teens-hi', imageAlt: 'Школяр махає прапорцем «hi!»',
    who: 'teen', teach: 'Курс англійської для школярів', ctx: 'Англійська для школярів', priceKey: 'school', from: '13 $',
    programs: { levels: LEVELS, extra: [['НМТ', 'ЗНО', 'podgotovka-k-zno-po-angliiskomu-onlain/'], ['DET', 'Exam', 'duolingo-english-test-preparation-online/'], ['Speaking', 'Course', 'dynamic-speaking-english-course-online-children/']] },
    whyText: 'Тисячі задоволених студентів, сертифіковані викладачі, власна онлайн-платформа для тренувань, ефективні ігрові методики та сотні додаткових digital-ресурсів. Приєднуйся — і ти розмовлятимеш англійською!',
    why: [['award', 'Сертифікований центр by Cambridge English'], ['chart', 'Навчання за міжнародною системою CEFR'], ['users', 'Кваліфіковані та привітні викладачі'], ['globe', 'Навчаємо online по всьому світу'], ['laptop', 'Ефективна online-платформа для тренувань']],
    priceTitle: 'Вартість навчання для школярів',
    startText: 'Знань зі шкільних уроків явно не досить? Однокласник вже отримав перший сертифікат Cambridge English, а ти ще плутаєш Present і Past Simple? Онлайн-навчання англійської — це сучасно й ефективно!',
    steps: ['Подзвони або натисни «Хочу вчитися»', 'Обери оптимальний формат навчання', 'Пройди перше безкоштовне заняття', 'Оплати перший пакет навчання', 'Поринь в англійську атмосферу'],
    tabs: [
      ['Безкоштовний демо-урок', p('Запрошуємо дітей і батьків на безкоштовний демо-урок з методистом у Google Meet або Zoom: знайомство з методикою, визначення рівня, обговорення цілей і завдань навчання, перегляд і тест онлайн-платформи.') + p('Також узгоджуємо розклад, частоту і дату старту навчання.') + tabImg('free-lesson-2')],
      ['Вибір онлайн-курсу', p(`За результатами вступного заняття методист підбере курс для дитини: програми від Pre A1 Starters до C1 Advanced, <a class="link" href="${u('podgotovka-k-zno-po-angliiskomu-onlain/')}">підготовка до НМТ (ЗНО)</a> або до міжнародних іспитів. Займатися можна вдома або в іншому зручному місці.`) + ul(['Комунікативний підхід у навчанні', 'Онлайн-платформа для тренувань і закріплення матеріалу', 'Комфортний графік: вранці, вдень або ввечері, після школи чи на вихідних', 'Інтенсивність залежно від цілей: підняти рівень, НМТ, міжнародні іспити', 'Підтримка й уважний підхід методиста до кожного студента'])],
      ['Заняття з Native Speaker', p('Почати заняття з носієм мови можна навіть з рівня Starter! Найкраще — паралельно з локальним викладачем EnglisHouse: з ним дитина опановує граматику і лексичну базу, а з носієм відпрацьовує знання в живому спілкуванні й долає мовний бар’єр.') + `<p class="big-quote" style="font-size:1.25rem">Щоб навчитися плавати — треба плавати. Щоб навчитися говорити англійською — потрібно говорити англійською!</p>` + tabImg('native-2')],
      ['Бонусні клуби', p('Щомісяця — безкоштовні розмовні онлайн-заняття для школярів: групова тематична зустріч, спілкування з носієм мови й повне занурення в англомовне середовище. Методист повідомить дату згідно з графіком, виходячи з програми та рівня.') + tabImg('clubs')],
      ['Сертифікат', p('Після проходження рівня та успішного підсумкового тесту — сертифікат школи.') + p('EnglisHouse — офіційний сертифікований центр підготовки до міжнародних іспитів: у нас можна складати пробні, а в кінці року і справжні іспити Cambridge English — Pre A1 Starters, A1 Movers, A2 Flyers, A2 Key (KET), B1 Preliminary (PET), B2 First (FCE), C1 Advanced (CAE).') + tabImg('certificate')],
    ],
    more: [['podgotovka-k-zno-po-angliiskomu-onlain/', 'exam-nmt', 'Підготовка до НМТ (ЗНО)', 'Середній бал студентів 185+'], ['pidgotovka-do-cambridge-yle-pre-a1-starters-a1-movers-a2-flyers-online/', 'exam-yle', 'Cambridge YLE', 'Starters, Movers, Flyers для 6–12 років'], ['dynamic-speaking-english-course-online-children/', 'speaking-kids', 'Speaking-курс для дітей', '30 хвилин розмовної практики, 7–16 років'], ['it-courses-online/', 'it-teens', 'IT-курс + English', 'Дизайн у Canva для 8–14 років']],
  },
  kids: {
    path: 'online-for-children/',
    title: 'Англійська для малюків онлайн — курси для дітей від 3 років | EnglisHouse',
    description: 'Онлайн-курси англійської для малюків від 3 років у EnglisHouse: індивідуальні ігрові заняття 35 або 45 хвилин з викладачем чи носієм мови. Від 13 $ за заняття. Безкоштовне вступне заняття.',
    crumb: 'Для малюків',
    eyebrow: 'Для малюків від 3 років · онлайн',
    h1: 'Англійська онлайн <span class="hl">для малюків</span>',
    lead: 'Вашій дитині виповнилося 3 роки? Це найвдаліший час почати вивчати англійську онлайн — у грі, з уважним педагогом.',
    bullets: ['Індивідуальні заняття 35 або 45 хвилин', 'Ігрові методики та digital-ресурси', 'З локальним викладачем або носієм мови', 'Перший сертифікат Cambridge Pre A1 Starters'],
    image: 'kids-ball', imageAlt: 'Дівчинка грається з м’ячем',
    who: 'kid36', teach: 'Курс англійської для дітей', ctx: 'Англійська для малюків', priceKey: 'kids', from: '13 $',
    programs: null,
    whyText: 'Англійська для дітей онлайн — це уважні до дітей викладачі, ефективні ігрові методики й digital-ресурси, задоволені та щасливі діти на заняттях. З нами процес навчання системний і цікавий.',
    why: [['award', 'Сертифікований центр by Cambridge English й уважні педагоги'], ['chart', 'Оцінка знань за міжнародною системою CEFR'], ['baby', 'Для дітей від 3 років'], ['globe', 'Навчаємо online по всьому світу'], ['laptop', 'Ефективна online-платформа та ігрові методики']],
    priceTitle: 'Вартість навчання для дошкільнят',
    startText: 'Хочете почати вчити англійську з малюком, але сумніваєтеся, чи готова дитина? Цікавить, як організувати навчання? Запрошуємо вас з малюком на перше безкоштовне заняття — познайомимося й зацікавимо майбутнього маленького студента.',
    steps: ['Зателефонуйте або натисніть «Хочу вчитися»', 'Оберіть оптимальний формат навчання', 'Пройдіть перше безкоштовне заняття', 'Сплатіть перший пакет навчання', 'Пориньте повністю в англійську атмосферу'],
    tabs: [
      ['Безкоштовне вступне заняття', p('Проходить онлайн. Методист знайомиться з вами і малюком, дізнається, чи є в дитини досвід занять мовою, обговорює ваші цілі й очікування від курсу, ділиться рекомендаціями щодо організації навчання — і грає з майбутнім студентом в англійські ігри.') + p('Також узгоджуємо розклад, частоту і дату початку навчання.') + tabImg('free-lesson-2')],
      ['Вибір онлайн-курсу', p('За результатами вступного заняття методист підбере програму і формат: індивідуальні заняття з локальним викладачем або носієм мови. Ви погоджуєте зручний час і дні.') + p(`Аналогічні етапи містять <a class="link" href="${u('online-for-schoolchildren/')}">курси англійської для школярів і підлітків</a>.`) + tabImg('lesson-choice')],
      ['Свята та бонусні клуби', p('Щомісяця — безкоштовні розмовні онлайн-заняття для маленьких студентів: групова тематична зустріч і спілкування в ігровій формі. Методист повідомить дату бонусного клубу, виходячи з рівня малюка.') + tabImg('clubs')],
      ['Сертифікат Cambridge', p('Після курсу для дошкільнят маленький студент може отримати свій перший сертифікат Pre A1 Starters від Cambridge English.') + p('Тест не передбачає оцінки «склав» чи «не склав»: сертифікат отримують усі маленькі студенти, які приходять на іспит після курсу. Такий досвід мотивує дітей і далі розвивати мовні навички.') + tabImg('certificate')],
    ],
    more: [['online-for-schoolchildren/', 'teens-hi', 'Англійська для школярів', 'Коли дитина підросте: від Starters до C1'], ['pidgotovka-do-cambridge-yle-pre-a1-starters-a1-movers-a2-flyers-online/', 'exam-yle', 'Cambridge YLE', 'Starters, Movers, Flyers для 6–12 років'], ['online-for-adults/', 'adults', 'Англійська для батьків', 'Кожен 5-й учень привів на заняття батьків'], ['gift/', 'gift', 'Подарунковий сертифікат', 'Знання у подарунок']],
  },
});

function programsSection(c) {
  if (!c.programs) return '';
  return `<section class="section" id="programs">
  <div class="container">
    <div class="split split--even" style="align-items:center">
      <div class="stack" style="--stack:1.25rem">
        <p class="eyebrow">Programs</p>
        <h2 class="h2">Програми для кожного рівня — від A0 до C1</h2>
        <p class="lead">Навчання за міжнародною системою CEFR: чіткий план для кожного рівня. Рівень визначимо на безкоштовному демо-уроці або в онлайн-тесті.</p>
        <div class="chips">${c.programs.extra.map(([code, n, href]) => `<a class="chip chip--link" href="${u(href)}"><b>${code}</b> ${n} ${icon('arrow-ur')}</a>`).join('')}</div>
        <div class="actions mt-1"><a class="btn btn--dark" href="${u('test/')}">${icon('test')} Визначити рівень онлайн</a></div>
      </div>
      ${levelsLadder(c.programs.levels)}
    </div>
  </div>
</section>`;
}

function render(c) {
  const faq = faqSection(faqFor(c.path.replace('/', '')), { cream: true });
  const hero = pageHero({
    crumbs: [[c.path, c.crumb]], eyebrow: c.eyebrow, title: c.h1, lead: c.lead, bullets: c.bullets,
    price: c.from, facts: [['video', 'Онлайн у Zoom'], ['calendar', 'Розпочато набір у групи на грудень']].slice(0, c.priceKey === 'kids' ? 1 : 2),
    image: c.image, imageAlt: c.imageAlt, card: !!c.card, who: c.who, ctx: c.ctx, type: 'aud-hero', secondary: { href: '#prices', label: 'Ціни' },
  });
  const why = `<section class="section section--cream" id="why"><div class="container">${sectionHead({ eyebrow: 'Why EnglisHouse', title: 'Чому варто вчитися у нас', lead: c.whyText, split: true })}${featGrid(c.why.map(([ic, t]) => [ic, t, '']), 3)}</div></section>`;
  const prices = `<section class="section" id="prices"><div class="container">
    ${sectionHead({ eyebrow: 'Prices', title: c.priceTitle, lead: 'Ціна за одне заняття вже з урахуванням знижки 10%. Оплата пакетами по 5 або 10 занять — карткою, Google Pay або Apple Pay.', split: true })}
    <div class="price-layout${PRICES[c.priceKey].plans.length > 2 ? ' price-layout--wide' : ''}"><div class="stack" style="--stack:1rem">${priceBlock(c.priceKey)}<p class="price-note">${icon('info')}<span>Не впевнені, який формат обрати? Методист порадить на безкоштовному демо-уроці. Усі ціни — на сторінці <a class="link" href="${u('price/')}">Ціни</a>.</span></p></div>${discountCard()}</div>
  </div></section>`;
  const process = `<section class="section section--ink" id="process"><div class="container">
    <div class="split split--40" style="align-items:start">
      <div class="stack" style="--stack:1.25rem">
        <p class="eyebrow">How to start</p>
        <h2 class="h2">Як почати навчатися</h2>
        <p class="lead">${c.startText}</p>
        <ol class="mini-steps">${c.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
        <div class="actions mt-1">${ctaBtn('Хочу вчитися', { who: c.who, ctx: c.ctx, type: 'aud-start' }, 'btn btn--primary btn--lg')}</div>
      </div>
      <div class="stack" style="--stack:1rem"><p class="eyebrow">Процес навчання</p>${stagesTabs(c.tabs, { label: 'Процес навчання' })}</div>
    </div>
  </div></section>`;
  const body = [
    hero,
    programsSection(c),
    why,
    prices,
    process,
    teachersSection({ list: TEACHERS.filter((t) => !c.teach || t.courses.includes(c.teach)).slice(0, 12), title: 'Наші викладачі' }),
    testBanner(),
    faq.html,
    moreSection(c.more, { title: 'Вам також може підійти' }),
    ctaSection({ who: c.who, ctx: c.ctx, type: 'aud-final' }),
  ].join('\n');
  return { body, schema: [faq.schema, crumbSchema([[c.path, c.crumb]])] };
}

export default Object.entries(PAGES()).map(([k, c]) => ({ path: c.path, title: c.title, description: c.description, render: () => render(PAGES()[k]) }));
