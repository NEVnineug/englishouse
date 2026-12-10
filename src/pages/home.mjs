import { u, asset, icon, arrow, img, roofSvg, ctaBtn, leadForm, leadAttrs } from '../lib/core.mjs';
import { sectionHead, priceTabs, discountLadder, teachersSection, faqSection, stepsSection, testBanner, examsGrid, blogSection, ctaSection, moreSection, faqFor, TEACHERS } from '../lib/components.mjs';
import { SITE, STATS } from '../data/site.mjs';

function hero() {
  return `<section class="hero">
  <div class="container">
    <div class="hero__grid">
      <div class="hero__copy">
        <p class="eyebrow">Онлайн-школа англійської для всієї родини</p>
        <h1 class="hero__title">Допомагаємо заговорити англійською <span class="en">since 2004</span></h1>
        <p class="lead">Онлайн-курси для дорослих, школярів і дітей від 3 років — індивідуально або в міні-групі 2–4 особи, з українським викладачем чи носієм мови. Почніть з безкоштовного демо-уроку: визначимо рівень і підберемо програму під вашу мету.</p>
        <div class="actions">${ctaBtn('Записатися на безкоштовний урок', { type: 'hero' }, 'btn btn--primary btn--lg')}<a class="tlink" href="${u('test/')}">${icon('test')}<span>Пройти тест рівня <small>~10 хв</small></span></a></div>
        <ul class="hero__proof">
          <li><b>${STATS.students}+</b><span>студентів вже speak English</span></li>
          <li><b>${STATS.teachers}</b><span>досвідчених і сертифікованих викладачів</span></li>
          <li class="cam"><img src="${asset('img/brand/cambridge.webp')}" alt="Cambridge English Exam Preparation Centre" width="213" height="35"><span>Офіційний центр підготовки</span></li>
        </ul>
      </div>
      <div class="hero__visual" aria-hidden="false">
        <div class="hero__blob"></div>
        ${roofSvg('hero__roof', 4.2)}
        ${img('family-wide', 'Родина вивчає англійську онлайн з EnglisHouse — для українців по всьому світу', { cls: 'hero__img', eager: true })}
        <div class="float float--a"><span class="float__dot">${icon('video')}</span><span><b>Урок у Zoom</b>60 хвилин, з будь-якої країни</span></div>
        <div class="float float--b"><span class="float__dot float__dot--sun">${icon('chat')}</span><span><b>Розмовні клуби</b>безкоштовно для студентів</span></div>
      </div>
    </div>
    <div class="quick" id="quick">
      <div class="quick__card">
        <div class="quick__head"><strong>Запис на безкоштовний демо-урок</strong><span>${icon('clock')} Передзвонимо протягом 15 хвилин у робочий час</span></div>
        ${leadForm({ type: 'hero-quick', variant: 'quick', cta: 'Записатися' })}
      </div>
    </div>
  </div>
</section>`;
}

function audience() {
  const card = (cls, tag, title, text, bullets, price, href, im, alt, lead = false) => `<article class="aud__card ${cls}${lead ? ' aud__card--lead' : ''} rv">
    <span class="aud__tag">${tag}</span>
    <h3><a class="stretched" href="${u(href)}">${title}</a></h3>
    <p>${text}</p>
    <ul class="roofs small">${bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
    <div class="aud__img">${img(im, alt)}</div>
    <div class="aud__foot"><span class="aud__price">від <b>${price}</b> / заняття</span><span class="aud__go">${icon('arrow')}</span></div>
  </article>`;
  return `<section class="section" id="courses">
  <div class="container">
    ${sectionHead({ eyebrow: 'Courses', title: 'Курс під ваш вік і вашу мету', lead: 'Програми за міжнародною системою CEFR — від нульового рівня до C1. Оберіть напрям, а точну програму методист підбере на демо-уроці.', split: true })}
    <div class="aud">
      ${card('', 'Дорослим', 'Англійська для роботи, навчання і подорожей', 'Індивідуально з носієм мови або локальним викладачем, чи в міні-групі. Загальна, розмовна та бізнес-англійська.', ['Тренуйте лексику і граматику на online-платформі', 'Безкоштовні розмовні клуби', 'Прогрес під контролем методиста', 'Підготовка до ЄВІ, FCE, CAE'], '13 $', 'online-for-adults/', 'adults', 'Дорослі студенти вивчають англійську', true)}
      ${card('aud__card--sun', 'Школярам 7–17', 'Англійська для школи, іспитів і майбутнього', 'Від Starters до C1 Advanced, підготовка до НМТ та Cambridge Exams.', ['Speaking з носієм мови', 'Підготовка до НМТ (ЗНО) на 200 балів'], '13 $', 'online-for-schoolchildren/', 'teens', 'Школяр зі смартфоном')}
      ${card('aud__card--orange', 'Малюкам 3–6', 'Перша англійська — у грі', 'Ігрові індивідуальні заняття 35 або 45 хвилин. Навчимо говорити, читати й розуміти.', ['Уважні педагоги та яскраві матеріали'], '13 $', 'online-for-children/', 'kids', 'Дитина на онлайн-уроці англійської')}
    </div>
    <div class="aud__row">
      <a class="mini rv" href="${u('dynamic-speaking-english-course-online-adults/')}"><span class="mini__ico">${icon('mic')}</span><span><strong>Speaking-курс</strong><span>30 хв · 100% розмовна практика · від 11 $</span></span>${arrow()}</a>
      <a class="mini rv" style="--d:.06s" href="#exams"><span class="mini__ico" style="background:var(--violet-50);color:var(--violet-700)">${icon('award')}</span><span><strong>Підготовка до іспитів</strong><span>CAE, FCE, PET, KET, YLE, НМТ, ЄВІ, DET</span></span>${arrow()}</a>
      <a class="mini rv" style="--d:.12s" href="${u('it-courses-online/')}"><span class="mini__ico" style="background:var(--sky-50);color:#0d6b98">${icon('palette')}</span><span><strong>IT-курс + English</strong><span>Дизайн у Canva для дітей 8–14 років</span></span>${arrow()}</a>
    </div>
  </div>
</section>`;
}

function why() {
  return `<section class="section section--cream" id="why">
  <div class="container">
    ${sectionHead({ eyebrow: 'Why EnglisHouse', title: 'Чому у нас вчаться вже понад 20 років', lead: 'Тисячі задоволених студентів, сертифіковані викладачі, ефективні методики, сотні розмовних клубів та спецкурсів.', split: true })}
    <div class="bento">
      <div class="tile tile--dark b-2 b-tall rv">
        <span class="cambridge"><img src="${asset('img/brand/cambridge.webp')}" alt="Cambridge English Exam Preparation Centre" width="213" height="35" loading="lazy"></span>
        <h3 class="h2" style="font-size:clamp(1.6rem,1.2rem + 1.4vw,2.3rem)">Офіційний сертифікований центр підготовки до Cambridge Exams</h3>
        <p>Готуємо до A2 Key, B1 Preliminary, B2 First, C1 Advanced та дитячих Starters, Movers, Flyers — за офіційними матеріалами Cambridge, з регулярними пробними тестами.</p>
        <div style="display:flex;gap:2.5rem;flex-wrap:wrap;margin-top:auto;padding-top:1rem"><div><div class="tile__num" style="color:var(--sun)">${STATS.cambridge}</div><p class="small">студентів склали Cambridge Exams</p></div><div><div class="tile__num">${STATS.since}</div><p class="small">рік заснування школи</p></div></div>
      </div>
      <div class="tile rv" style="--d:.06s"><h3>Навчання за системою CEFR</h3><p>Чіткий план для кожного рівня: від A0 до C1. Курс — у середньому 50 уроків.</p><div class="cefr" aria-hidden="true"><span>A1</span><span>A2</span><span>B1</span><span>B2</span><span>C1</span><span>C2</span></div></div>
      <div class="tile tile--sun rv" style="--d:.12s"><span class="tile__ico" style="background:#fff;color:#8a5a00">${icon('chat')}</span><h3>Безкоштовні розмовні клуби</h3><p>Щомісяця — тематичні клуби з носієм мови в невеликих групах за рівнем.</p></div>
      <div class="tile rv"><span class="tile__ico">${icon('laptop')}</span><h3>Власна online-платформа 24/7</h3><p>Домашні завдання, інтерактивні вправи й матеріали курсу — в одному місці. Вже ${STATS.platform} студентів на платформі.</p></div>
      <div class="tile tile--orange rv" style="--d:.06s"><span class="tile__ico" style="background:#fff;color:var(--orange-700)">${icon('chart')}</span><h3>Прогрес під контролем методиста</h3><p>Проміжні тести після кожного модуля, фідбек викладача після уроку, корекція програми.</p></div>
      <div class="tile rv" style="--d:.12s"><span class="tile__ico">${icon('award')}</span><h3>Сертифікат після курсу</h3><p>Після фінального тесту — сертифікат EnglisHouse про рівень за CEFR. Можемо надіслати поштою.</p></div>
    </div>
  </div>
</section>`;
}

function stats() {
  return `<section class="section section--dark section--tight">
  <div class="container">
    <div class="stats">
      <div class="stat rv"><b data-count="14500">${STATS.students}<sup>+</sup></b><span>студентів вже speak English</span></div>
      <div class="stat rv" style="--d:.06s"><b data-count="120">${STATS.teachers}</b><span>досвідчених та сертифікованих викладачів</span></div>
      <div class="stat rv" style="--d:.12s"><b data-count="200">${STATS.abroad}</b><span>студентів з-за кордону навчаються щомісяця</span></div>
      <div class="stat rv" style="--d:.18s"><b>1 із 5</b><span>учнів привів на заняття своїх батьків</span></div>
    </div>
  </div>
</section>`;
}

function lesson() {
  return `<section class="section section--ink" id="lesson">
  <div class="container">
    <div class="split split--40" style="align-items:start">
      <div class="stack" style="--stack:1.25rem">
        <p class="eyebrow">Inside a lesson</p>
        <h2 class="h2">Як проходить урок</h2>
        <p class="lead">Уроки проходять у Zoom і тривають 60 хвилин. Найбільший фокус на кожному занятті — говоріння.</p>
        <ul class="checks"><li>Міні-група 2–4 особи: двічі на тиждень, кожен встигає говорити</li><li>Індивідуально: ви обираєте частоту й час, графік можна змінювати</li><li>Заняття з 9:00 до 21:00 за київським часом, і на вихідних теж</li></ul>
      </div>
      <div>
        <div class="flow__bar" aria-hidden="true"></div>
        <ol class="flow" role="list">
          <li class="flow__item rv"><span class="flow__k">Warm-up</span><b>Розминка</b><p>Короткий старт, щоб налаштуватися на англійську.</p></li>
          <li class="flow__item rv" style="--d:.08s"><span class="flow__k">New topic</span><b>Нова тема</b><p>Викладач презентує лексику чи граматику.</p></li>
          <li class="flow__item rv" style="--d:.16s"><span class="flow__k">Practice</span><b>Практика</b><p>Інтерактивні вправи та живе спілкування під ваші цілі.</p></li>
          <li class="flow__item rv" style="--d:.24s"><span class="flow__k">Homework</span><b>Платформа 24/7</b><p>Домашні завдання онлайн, результати бачить викладач.</p></li>
        </ol>
        <div class="split mt-4" style="gap:1rem;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
          <div class="value"><b>Пропустили?</b><span>Індивідуальне заняття можна перенести без втрат, попередивши за 24 години. Для груп — надішлемо матеріали та відеозапис уроку.</span></div>
          <div class="value"><b>Native Speaker</b><span>Носії мови з країн, де англійська офіційна, спілкуються з вами виключно англійською.</span></div>
        </div>
      </div>
    </div>
  </div>
</section>`;
}

function pricing() {
  return `<section class="section" id="prices">
  <div class="container">
    ${sectionHead({ eyebrow: 'Prices', title: 'Прозорі ціни без сюрпризів', lead: 'Вартість від 350 грн за заняття. Що більший пакет — то вигідніше: знижки до 25%.', split: true })}
    ${priceTabs()}
    <div class="split mt-5" style="align-items:end">
      <div class="stack" style="--stack:1rem"><p class="eyebrow">Discounts</p><h3 class="h2" style="font-size:clamp(1.6rem,1.2rem + 1.4vw,2.4rem)">Більший пакет — нижча ціна заняття</h3><p class="muted">Гарантована знижка 10% на перший пакет навчання. Сімейна знижка 5% для другого члена родини. Знижки не сумуються з акціями.</p>${ctaBtn('Розрахувати вартість на демо-уроці', { type: 'discounts' }, 'btn btn--dark')}</div>
      ${discountLadder()}
    </div>
  </div>
</section>`;
}

function exams() {
  return `<section class="section section--cream" id="exams">
  <div class="container">
    ${sectionHead({ eyebrow: 'Exams', title: 'Підготовка до іспитів — з офіційним центром Cambridge', lead: 'Структуровані програми під формат кожного іспиту, пробні тести й стратегії виконання завдань.', split: true })}
    ${examsGrid()}
  </div>
</section>`;
}

export default [{
  path: '',
  title: 'Англійська онлайн — онлайн-курси англійської мови для дорослих і дітей | EnglisHouse',
  description: 'Онлайн-курси англійської в школі EnglisHouse з 2004 року: для дорослих, школярів і дітей від 3 років. Офіційний центр підготовки до Cambridge Exams. Запишіться на безкоштовний демо-урок.',
  render() {
    const faq = faqSection(faqFor('index'), { cream: true, lead: 'Про формати, розклад, оплату й демо-урок — коротко і по суті.' });
    const body = [
      hero(),
      audience(),
      why(),
      stats(),
      stepsSection({
        eyebrow: 'How to start', title: 'Від заявки до першого уроку — 4 кроки',
        lead: 'Не знаєте, який формат підійде, скільки разів на тиждень займатися і скільки часу до рівня «Вільно кажу»? Це вирішимо разом на демо-уроці.',
        steps: [['Залиште заявку', 'Через форму на сайті, у Telegram або за телефоном. Менеджер зв’яжеться протягом 15 хвилин у робочий час.'], ['Безкоштовний демо-урок', 'До 40 хвилин з методистом: рівень, цілі, терміни, знайомство з платформою.'], ['Підберемо викладача і програму', 'Формат, частоту та розклад, які поєднуються з роботою чи навчанням.'], ['Поринайте в англійську', 'Уроки, платформа 24/7, розмовні клуби та сертифікат після курсу.']],
      }),
      lesson(),
      pricing(),
      exams(),
      teachersSection({ list: TEACHERS.slice(0, 10) }),
      testBanner(),
      moreSection([
        ['english-in-dnipro/', 'city', 'Навчання у Дніпрі', '4 школи офлайн: групи, міні-групи та індивідуальні уроки'],
        ['online-in-poland/', 'family-poland', 'Для українців у Польщі', 'Онлайн по всій Польщі, оплата в злотих, Egzamin ósmoklasisty і Matura'],
        ['gift/', 'gift', 'Подарунковий сертифікат', 'Знання у подарунок — на будь-яку суму та формат навчання'],
        ['it-courses-online/', 'it-design', 'IT-курс + English', 'Дизайн у Canva та IT-англійська для дітей 8–14 років'],
      ], { title: 'Ще в EnglisHouse' }),
      faq.html,
      blogSection(),
      ctaSection(),
    ].join('\n');
    return { body, schema: [faq.schema] };
  },
}];
