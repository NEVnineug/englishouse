import { u, icon, img, ctaBtn, roofSvg } from '../lib/core.mjs';
import { pageHero, sectionHead, stagesTabs, faqSection, ctaSection, featGrid, faqFor, crumbSchema } from '../lib/components.mjs';

// Content from englishouse.ua/it-courses-online/. The original page shows no prices — price is given by the manager.
const COURSES = [
  { name: 'Дизайн KID', age: '8–10 років', img: 'it-kids', color: 'sun', who: 'kid711',
    text: 'Ваша дитина любить творчі завдання? Курс «Дизайн KID» у ігровій формі навчить основ графічного дизайну.',
    label: 'На вашу дитину чекає:',
    items: ['Основи графічного дизайну через гру та інтерактивні завдання', 'Прості, але яскраві проєкти: листівки, наліпки, плакати', 'Знайомство з базовими інструментами Canva', 'Розвиток креативності та уяви через творчі завдання', 'Кольори, форми та основи композиції', 'Проста англійська IT-термінологія'] },
  { name: 'Дизайн Teens', age: '11–14 років', img: 'it-teens', color: 'violet', who: 'teen',
    text: 'Ваш підліток цікавиться сучасними технологіями і мріє створювати круті дизайни? «Дизайн Teens» — можливість зануритися у графічний дизайн і почати будувати майбутню кар’єру.',
    label: 'Що отримає ваша дитина:',
    items: ['Принципи графічного дизайну та типографіки', 'Власні проєкти: логотипи, банери, пости для соцмереж', 'Робота з просунутими інструментами Canva', 'Основи анімації та створення простих макетів', 'Власний стиль і портфоліо проєктів', 'Професійна англійська термінологія у сфері дизайну'] },
];
const AFTER = [
  ['У навчанні', ['Краще розуміння математики та логіки', 'Вміння створювати цікаві презентації та проєкти', 'Покращення навичок вирішення складних задач', 'Розвиток уваги та зосередженості', 'Вивчення нових цифрових інструментів']],
  ['У житті', ['Створення власних вебсайтів або блогів', 'Вміння захищати свої дані в інтернеті', 'Можливість розробляти прості ігри та додатки', 'Навички редагування фото та відео', 'Розуміння, як працюють сучасні технології']],
  ['Для кар’єри', ['Основи програмування та дизайну', 'Навички роботи з даними та аналізу інформації', 'Вміння працювати в команді над технічними проєктами', 'Розуміння принципів штучного інтелекту', 'Здатність швидко вчитися новим технологіям']],
];
const ul = (items) => `<ul class="checks checks--sm">${items.map((x) => `<li>${x}</li>`).join('')}</ul>`;

function render() {
  const faq = faqSection(faqFor('it-courses-online'), { cream: true });
  const hero = pageHero({
    crumbs: [['it-courses-online/', 'IT-курси для дітей']],
    eyebrow: 'IT + English · для дітей 8–14 років',
    title: 'Комп’ютерні курси онлайн <span class="hl">для дітей</span>',
    lead: 'Мрієш працювати в IT і створювати власні розробки? Онлайн-курси EnglisHouse — квиток у світ цифрових технологій і дизайну, не виходячи з дому.',
    bullets: ['Програма розроблена фахівцями IT-технологій', 'Інтерактивні уроки на сучасній навчальній платформі', 'Реальні проєкти та актуальні інструменти', 'Покращення знань IT-англійської'],
    facts: [['users', 'Міні-групи 4–8 учнів'], ['palette', 'Дизайн у Canva'], ['award', 'Сертифікат після курсу']],
    image: 'it-design', imageAlt: 'Ілюстрація: дитина створює дизайн на комп’ютері', card: true,
    who: 'kid711', ctx: 'IT-курс для дітей', type: 'it-hero', secondary: { href: '#courses', label: 'Обрати курс' },
    after: '<p class="chip chip--green" style="justify-self:start">Відкрито набір на IT-курси для дітей та підлітків</p>',
  });
  const promo = `<section class="section section--tight"><div class="container"><div class="banner banner--violet rv">
    ${roofSvg('deco-roof', 6)}
    <div class="stack" style="--stack:1rem"><p class="banner__big">Canva + AI + English</p><h2 class="h2" style="font-size:clamp(1.5rem,1.2rem + 1.4vw,2.2rem)">Створи власну новорічну анімовану листівку 🎄</h2><p class="lead" style="color:#fff">Даруємо безкоштовне IT-заняття у грудні 🎁</p><div class="actions">${ctaBtn('Скористатися', { who: 'kid711', ctx: 'IT: новорічна листівка Canva + AI', type: 'it-promo', title: 'Безкоштовне IT-заняття: Canva + AI + English' }, 'btn btn--primary btn--lg')}</div></div>
    <div class="banner__img">${img('gift-santa', 'Новорічний подарунок')}</div>
  </div></div></section>`;
  const why = `<section class="section" id="why"><div class="container">${sectionHead({ eyebrow: 'Why EnglisHouse', title: 'Чому варто вчитися у нас', lead: 'IT-курс для школярів — можливість отримати сучасні навички та знання, які знадобляться в майбутньому.', split: true })}${featGrid([['laptop', 'Практичні навички онлайн по всьому світу'], ['award', 'IT-англійська від сертифікованого центру Cambridge'], ['users', 'Міні-групи з однолітками'], ['book', 'Матеріали на онлайн-платформі 24/7'], ['star', 'Сертифікат про завершення курсу']].map(([i, t]) => [i, t, '']))}</div></section>`;
  const courses = `<section class="section section--cream" id="courses"><div class="container">
    ${sectionHead({ eyebrow: 'Courses', title: 'Оберіть IT\u2011курс для дитини', lead: 'Курси розподілені за віком, щоб дитина навчалася серед однолітків зі схожими інтересами.', split: true })}
    <div class="cols-2">${COURSES.map((c, i) => `<article class="course course--${c.color} rv" style="--d:${i * 0.08}s">
      <div class="course__top"><div><p class="course__age">${c.age}</p><h3 class="h2" style="font-size:clamp(1.6rem,1.2rem + 1.4vw,2.3rem)">${c.name}</h3></div><div class="course__img">${img(c.img, '')}</div></div>
      <p>${c.text}</p><p class="strong">${c.label}</p>${ul(c.items)}
      <div class="course__foot"><p class="small muted">Вартість і розклад груп — у менеджера</p>${ctaBtn('Записатися на демо-заняття', { who: c.who, ctx: `IT-курс «${c.name}» (${c.age})`, type: 'it-course', title: `${c.name}: безкоштовне демо-заняття` }, 'btn btn--primary')}</div>
    </article>`).join('')}</div>
  </div></section>`;
  const process = `<section class="section section--ink" id="process"><div class="container">
    <div class="split split--40" style="align-items:start">
      <div class="stack" style="--stack:1.25rem">
        <p class="eyebrow">How to start</p><h2 class="h2">Як почати навчатися онлайн</h2>
        <p class="lead">Запрошуємо вас з дитиною на безкоштовне демо-заняття: познайомитеся з програмою курсу, дитина виконає перше творче завдання, а ви обговорите всі організаційні питання.</p>
        <ol class="mini-steps">${['Запишіться на демо-урок', 'Оберіть оптимальний формат навчання', 'Пройдіть перше безкоштовне демо-заняття', 'Оплатіть перший пакет навчання', 'Пориньте у сферу дизайну та IT'].map((s) => `<li>${s}</li>`).join('')}</ol>
        <div class="actions mt-1">${ctaBtn('Записатися на демо-урок', { who: 'kid711', ctx: 'IT-курс для дітей', type: 'it-start' }, 'btn btn--primary btn--lg')}</div>
      </div>
      <div class="stack" style="--stack:1rem"><p class="eyebrow">Процес навчання</p>${stagesTabs([
        ['Безкоштовне демо-заняття', '<p>Триває до 40 хвилин, бажано приєднатися разом з дитиною. Методист-викладач розповість про курс, дитина спробує себе через творче завдання, а ви дізнаєтеся організаційні деталі й отримаєте відповіді на питання.</p>'],
        ['Вибір курсу', `<p>Усі курси розподілені за віковими категоріями. Обираючи відповідний курс, ви забезпечуєте дитині:</p>${ul(['Навчання серед однолітків зі схожими інтересами та рівнем розвитку', 'Матеріал, адаптований під вікові особливості', 'Спілкування та співпрацю з дітьми того ж віку', 'Комфортну атмосферу, де кожен почувається впевнено'])}`],
        ['Особливості навчання', ul(['Невеликі групи по 4–8 учнів — увага кожній дитині', 'Інтерактивні ресурси та практичні завдання', 'Усі матеріали доступні 24/7 на онлайн-платформі', 'Можливість поглибити англійську в IT-сфері', 'Підсумкова сертифікація підтверджує здобуті навички'])],
        ['IT-англійська', `<p>Разом з основами графічного дизайну дитина вивчає IT-англійську — і може не лише створювати візуальні проєкти, а й вільно говорити про дизайн і технології. Подвійна користь в одному курсі!</p><p><a class="link" href="${u('online-for-schoolchildren/')}">Онлайн-курси англійської для школярів →</a></p>`],
        ['Сертифікат', '<p>Наприкінці курсу — фінальний тест: питання з теорії та творче завдання. За результатами дитина отримує сертифікат про успішне проходження курсу в електронному форматі.</p>'],
      ], { label: 'Процес навчання' })}</div>
    </div>
  </div></section>`;
  const after = `<section class="section" id="after"><div class="container">
    ${sectionHead({ eyebrow: 'After the course', title: 'Що чекає дитину після IT-курсу', center: true })}
    <div class="cols-3">${AFTER.map(([t, items], i) => `<div class="feat rv" style="--d:${i * 0.06}s"><span class="tile__ico">${icon(['book', 'home', 'briefcase'][i])}</span><h3>${t}</h3>${ul(items)}</div>`).join('')}</div>
  </div></section>`;
  const body = [hero, why, courses, promo, process, after, faq.html, ctaSection({ who: 'kid711', ctx: 'IT-курс для дітей', type: 'it-final', title: 'Запишіть дитину на безкоштовне демо-заняття', lead: 'До 40 хвилин онлайн разом з дитиною: знайомство з курсом, перше творче завдання та відповіді на всі організаційні питання.' })].join('\n');
  return { body, schema: [faq.schema, crumbSchema([['it-courses-online/', 'IT-курси для дітей']])] };
}

export default [{
  path: 'it-courses-online/',
  title: 'IT-курси для дітей онлайн: дизайн у Canva + English | EnglisHouse',
  description: 'Комп’ютерні курси онлайн для дітей 8–14 років: «Дизайн KID» і «Дизайн Teens» у Canva, IT-англійська, міні-групи 4–8 учнів, сертифікат. Безкоштовне демо-заняття.',
  render,
}];
