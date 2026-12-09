// Teachers catalog, blog index and 404.
import { u, icon, arrow, img, ctaBtn, esc } from '../lib/core.mjs';
import { TEACHERS, teacherCard, teacherData, teacherModal, sectionHead, testBanner, ctaSection, crumbs, crumbSchema, postCard } from '../lib/components.mjs';
import { SITE, BLOG } from '../data/site.mjs';

// ---------- /teachers/ ----------
// Filters map to the course lists published in each teacher's profile on englishouse.ua.
const FILTERS = [
  ['all', 'Усі'],
  ['Курс англійської для дітей', 'Для малюків і дітей'],
  ['Курс англійської для школярів', 'Для школярів'],
  ['Підготовка до ЗНО/НМТ', 'НМТ'],
  ['Курс ЄВІ для магістрів та аспірантів', 'ЄВІ'],
  ['Підготовка до іспитів Cambridge Exams', 'Cambridge Exams'],
  ['Бізнес-англійська', 'Бізнес-англійська'],
  ['Курс просунутої англійської', 'Просунута англійська'],
];

function teachersPage() {
  const cr = [['teachers/', 'Викладачі']];
  const filters = FILTERS.map(([f, label]) => {
    const n = f === 'all' ? TEACHERS.length : TEACHERS.filter((t) => (t.courses || []).includes(f)).length;
    return `<button type="button" class="filter" data-filter="${esc(f)}" aria-pressed="${f === 'all'}">${label} <span class="filter__n">${n}</span></button>`;
  }).join('');
  const cards = TEACHERS.map((t, i) => `<div class="tgrid__item" data-courses="${esc((t.courses || []).join('|'))}">${teacherCard(t, { lazy: i > 7 })}</div>`).join('');
  const body = [
    `<section class="phero phero--slim"><div class="container">${crumbs(cr)}
      <div class="split split--even" style="align-items:end">
        <div class="stack" style="--stack:1rem;max-width:720px"><p class="eyebrow">Our teachers</p><h1 class="h1">Викладачі, з якими <span class="hl">хочеться говорити</span></h1>
          <p class="lead">Кожен викладач EnglisHouse володіє англійською не нижче C1, має профільну освіту або міжнародні сертифікати та проходить стажування. Навчальний процес супроводжує методичний відділ.</p></div>
        <div class="stack" style="--stack:1rem"><ul class="checks checks--sm"><li>Підберемо викладача під ваш рівень, мету та графік</li><li>Можна змінити викладача, якщо формат не підійшов</li><li>Знайомство — на безкоштовному демо-уроці</li></ul>
          <div class="actions">${ctaBtn('Підібрати викладача', { type: 'teachers', ctx: 'Підбір викладача', title: 'Підберемо викладача під вашу мету' }, 'btn btn--primary')}</div></div>
      </div>
    </div></section>`,
    `<section class="section" style="padding-top:1.5rem"><div class="container">
      <div class="filter-row js-filters" role="group" aria-label="Фільтр за курсом" data-target="tgrid" data-counter="tcount">${filters}</div>
      <p class="small muted" style="margin:-1rem 0 1.5rem" aria-live="polite">Показано викладачів: <b id="tcount">${TEACHERS.length}</b></p>
      <div class="tgrid" id="tgrid">${cards}</div>
    </div>${teacherData(TEACHERS)}${teacherModal()}</section>`,
    testBanner({ title: 'Дізнайтеся свій рівень — і ми підберемо викладача саме під нього' }),
    ctaSection({ ctx: 'Підбір викладача', type: 'teachers-final', title: 'Познайомтеся з викладачем на безкоштовному уроці', lead: 'Методист визначить ваш рівень, а менеджер підбере викладача під вашу мету, вік і графік. Урок ні до чого не зобов’язує.' }),
  ].join('\n');
  return { body, schema: [crumbSchema(cr)] };
}

// ---------- /blog/ ----------
// Articles live on the original site; the index links to them (category filters included).
const CATS = [['Все', '/blog/'], ['IT-курси', '/blog/it-kursy/'], ['Курси', '/blog/courses/'], ['Свята', '/blog/prazdniki/'], ['Іспити', '/blog/ekzameny/'], ['Новини', '/blog/novosti/'], ['Навчання', '/blog/obuchenie/'], ['Воркшопи', '/blog/vorkshopy/']];

function blogPage() {
  const cr = [['blog/', 'Блог']];
  const [first, ...rest] = BLOG;
  const body = [
    `<section class="phero phero--slim"><div class="container">${crumbs(cr)}
      <div class="stack" style="--stack:1rem;max-width:780px"><p class="eyebrow">Blog</p><h1 class="h1">Блог про вивчення <span class="hl">англійської мови</span></h1>
        <p class="lead">Рівні CEFR, граматика, іспити та поради батькам — коротко й по ділу від команди EnglisHouse.</p></div>
      <nav class="filter-row mt-2" aria-label="Категорії блогу" style="margin-bottom:0">${CATS.map(([l, h], i) => `<a class="filter" href="${SITE.url}${h}" target="_blank" rel="noopener"${i === 0 ? ' aria-current="page"' : ''}>${l}</a>`).join('')}</nav>
    </div></section>`,
    `<section class="section" style="padding-top:2rem"><div class="container">
      <a class="post post--lead rv" href="${SITE.url}${first.url}" target="_blank" rel="noopener"><span class="post__img">${img(first.img, '', { eager: true })}</span><span class="stack" style="--stack:1rem"><span class="post__meta"><span class="chip chip--green">${first.cat}</span><time>${first.date}</time></span><h2 class="h2" style="font-size:clamp(1.5rem,1.1rem + 1.4vw,2.25rem)">${first.title}</h2><span class="link">Читати статтю ${arrow()}</span></span></a>
      <div class="posts posts--4 mt-3">${rest.map(postCard).join('')}</div>
      <div class="actions mt-3" style="justify-content:center"><a class="btn btn--dark" href="${SITE.url}/blog/?page=2" target="_blank" rel="noopener">Більше статей у блозі ${icon('arrow-ur')}</a></div>
    </div></section>`,
    testBanner(),
    ctaSection({ ctx: 'Блог', type: 'blog-final' }),
  ].join('\n');
  return { body, schema: [crumbSchema(cr)] };
}

// ---------- 404 ----------
function notFound() {
  const links = [['online-for-adults/', 'Англійська для дорослих'], ['online-for-schoolchildren/', 'Для школярів'], ['online-for-children/', 'Для малюків'], ['price/', 'Ціни'], ['test/', 'Тест рівня'], ['contacts/', 'Контакти']];
  const body = `<section class="section nf"><div class="container nf__grid">
    <div class="stack" style="--stack:1.25rem"><p class="nf__code" aria-hidden="true">404</p><h1 class="h1">Сторінку не знайдено</h1>
      <p class="lead">Можливо, посилання застаріло або сторінку перенесли. Почніть з головної або оберіть потрібний розділ:</p>
      <div class="actions"><a class="btn btn--primary" href="${u('')}">На головну ${arrow()}</a>${ctaBtn('Безкоштовний урок', { type: '404' }, 'btn btn--ghost')}</div>
      <ul class="nf__links">${links.map(([h, l]) => `<li><a class="link" href="${u(h)}">${l} ${arrow()}</a></li>`).join('')}</ul></div>
    <div class="nf__img">${img('test-cat', 'Кіт EnglisHouse зі знаком питання', { eager: true })}</div>
  </div></section>`;
  return { body, schema: [] };
}

export default [
  { path: 'teachers/', title: `Викладачі англійської EnglisHouse — ${TEACHERS.length} викладачів рівня C1+`, description: `Команда EnglisHouse: ${TEACHERS.length} викладачів англійської рівня C1–C2 з профільною освітою та міжнародними сертифікатами. Оберіть викладача за курсом і запишіться на безкоштовний урок.`, render: teachersPage },
  { path: 'blog/', title: 'Блог про вивчення англійської мови | EnglisHouse', description: 'Блог школи англійської EnglisHouse: рівні CEFR, граматика, підготовка до іспитів, IT-навички для дітей та поради батькам.', render: blogPage },
  { path: '404.html', file: '404.html', noindex: true, title: 'Сторінку не знайдено | EnglisHouse', description: 'Сторінку не знайдено. Перейдіть на головну сторінку школи англійської EnglisHouse.', render: notFound },
];
