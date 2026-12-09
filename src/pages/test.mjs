import { u, icon, arrow, img, asset, leadForm, esc } from '../lib/core.mjs';
import { sectionHead, ctaSection, crumbs, crumbSchema, featGrid } from '../lib/components.mjs';

// The original test is server-driven (questions are not published). This is a client-side placement test
// with the same rules as on englishouse.ua: one correct answer, recommended time, instant result on the CEFR scale.
const ADULT = {
  id: 'adult', title: 'Тест з англійської для дорослих', time: 20, label: '12+ років',
  q: [
    ['She ___ a teacher.', ['is', 'are', 'am', 'be'], 'A1'],
    ['I ___ coffee every morning.', ['drink', 'drinks', 'drinking', 'am drink'], 'A1'],
    ['There ___ two books on the table.', ['are', 'is', 'be', 'am'], 'A1'],
    ['___ you like pizza?', ['Do', 'Does', 'Are', 'Is'], 'A1'],
    ['My brother is ___ than me.', ['taller', 'more tall', 'tallest', 'the tallest'], 'A1'],
    ['Yesterday we ___ to the cinema.', ['went', 'go', 'have gone', 'goes'], 'A2'],
    ['I’ve lived here ___ 2019.', ['since', 'for', 'from', 'during'], 'A2'],
    ['Look! It ___ outside.', ['is raining', 'rains', 'rain', 'raining'], 'A2'],
    ['We haven’t got ___ milk left.', ['any', 'some', 'many', 'a'], 'A2'],
    ['If it rains tomorrow, we ___ at home.', ['will stay', 'would stay', 'stayed', 'are stay'], 'A2'],
    ['I’m used to ___ up early.', ['getting', 'get', 'got', 'have got'], 'B1'],
    ['The film was ___ boring that I fell asleep.', ['so', 'such', 'too', 'very'], 'B1'],
    ['By the time we arrived, the train ___.', ['had left', 'has left', 'leaves', 'was leave'], 'B1'],
    ['He asked me where ___.', ['I lived', 'did I live', 'do I live', 'I do live'], 'B1'],
    ['You ___ wear a uniform — it’s optional.', ['don’t have to', 'mustn’t', 'can’t', 'shouldn’t to'], 'B1'],
    ['If I ___ about the meeting, I would have come.', ['had known', 'knew', 'have known', 'would know'], 'B2'],
    ['She suggested ___ a taxi.', ['taking', 'to take', 'take', 'to taking'], 'B2'],
    ['The report ___ by the time the manager arrives.', ['will have been finished', 'will finish', 'is finishing', 'has finished'], 'B2'],
    ['I’d rather you ___ smoke in here.', ['didn’t', 'don’t', 'won’t', 'not'], 'B2'],
    ['Hardly ___ the house when it started to rain.', ['had we left', 'we had left', 'we left', 'did we left'], 'B2'],
    ['The new law will come ___ effect next month.', ['into', 'in', 'to', 'at'], 'C1'],
    ['Not until the results were published ___ how serious the problem was.', ['did we realise', 'we realised', 'we did realise', 'had we realise'], 'C1'],
    ['His argument doesn’t hold ___ under close scrutiny.', ['water', 'up', 'on', 'out'], 'C1'],
    ['She is said ___ the company a fortune last year.', ['to have saved', 'having saved', 'to save', 'that saved'], 'C1'],
    ['We need to get to the ___ of this problem.', ['bottom', 'floor', 'base', 'foot'], 'C1'],
  ],
  // [minScore, code, name, text, [href, label]]
  levels: [
    [0, 'A0', 'Starter', 'Ви на старті — і це чудова точка відліку. Почнемо з базових фраз, вимови та простих діалогів.', ['online-for-adults/', 'Англійська для дорослих з нуля']],
    [5, 'A1', 'Elementary', 'Розумієте прості фрази та можете розповісти про себе. Час розширити словниковий запас і заговорити впевненіше.', ['online-for-adults/', 'Загальний курс для дорослих']],
    [10, 'A2', 'Pre-Intermediate', 'Спілкуєтеся на побутові теми й розумієте основне. Наступний крок — вільніше говорити й прибрати страх помилок.', ['dynamic-speaking-english-course-online-adults/', 'Speaking-курс для дорослих']],
    [15, 'B1', 'Intermediate', 'Впевнено почуваєтеся в більшості повсякденних ситуацій. Можна цілитися в B2 або підготуватися до PET чи FCE.', ['pidgotovka-do-fce-online/', 'Підготовка до FCE (B2 First)']],
    [19, 'B2', 'Upper-Intermediate', 'Вільно спілкуєтеся на більшість тем і розумієте складні тексти. Час закріпити рівень сертифікатом або рухатися до C1.', ['pidgotovka-do-cae-online/', 'Підготовка до CAE (C1 Advanced)']],
    [23, 'C1', 'Advanced', 'Високий рівень: гнучко й точно висловлюєтеся. Підтвердьте його сертифікатом Cambridge C1 Advanced.', ['pidgotovka-do-cae-online/', 'Підготовка до CAE (C1 Advanced)']],
  ],
};
const KIDS = {
  id: 'kids', title: 'Тест з англійської для дітей', time: 25, label: 'до 12 років',
  q: [
    ['🐶 This is a ___.', ['dog', 'cat', 'fish'], 'Pre-A1'],
    ['🍎🍎🍎 How many apples? — ___ apples.', ['Three', 'Two', 'Five'], 'Pre-A1'],
    ['🍌 What colour is it? — It’s ___.', ['yellow', 'blue', 'red'], 'Pre-A1'],
    ['I ___ seven years old.', ['am', 'is', 'are'], 'Pre-A1'],
    ['Hello! What ___ your name?', ['is', 'am', 'are'], 'Pre-A1'],
    ['She ___ a red bike.', ['has got', 'have got', 'haves'], 'A1'],
    ['🐈🐈 There are two ___ in the garden.', ['cats', 'cat', 'cates'], 'A1'],
    ['I can ___ very fast.', ['run', 'runs', 'running'], 'A1'],
    ['📦 The cat is ___ the box.', ['in', 'at', 'of'], 'A1'],
    ['___ you like ice cream? — Yes, I do.', ['Do', 'Does', 'Are'], 'A1'],
    ['Yesterday I ___ my grandma.', ['visited', 'visit', 'visits'], 'A2'],
    ['My sister is ___ than me.', ['older', 'more old', 'oldest'], 'A2'],
    ['Look! We ___ football now.', ['are playing', 'plays', 'play are'], 'A2'],
    ['There isn’t ___ juice in the fridge.', ['any', 'some', 'a'], 'A2'],
    ['I ___ to the zoo last Sunday.', ['went', 'go', 'goes'], 'A2'],
  ],
  levels: [
    [0, 'Pre-A1', 'Starters', 'Чудовий старт! Дитина знайомиться з першими словами. Ігрові заняття допоможуть полюбити англійську з першого уроку.', ['online-for-children/', 'Англійська для малюків']],
    [6, 'A1', 'Movers', 'Дитина знає базові слова й прості фрази. Час розширювати словник і вчитися відповідати повними реченнями.', ['online-for-schoolchildren/', 'Англійська для школярів']],
    [11, 'A2', 'Flyers', 'Молодець! Дитина впевнено розуміє прості тексти й розповідає про себе. Можна готуватися до Cambridge A2 Flyers.', ['pidgotovka-do-cambridge-yle-pre-a1-starters-a1-movers-a2-flyers-online/', 'Підготовка до Cambridge YLE']],
  ],
};

const rules = (t) => `<ul class="rules"><li>${icon('clock')}<span>Рекомендований час — <b>${t.time} хвилин</b></span></li><li>${icon('check')}<span>Лише <b>одна правильна</b> відповідь</span></li><li>${icon('chart')}<span>Миттєвий результат за шкалою <b>CEFR</b></span></li></ul>`;

function quizApp(t) {
  const data = { id: t.id, q: t.q.map(([text, opts, lvl]) => ({ t: text, o: opts, l: lvl })), levels: t.levels.map(([min, code, name, text, [href, label]]) => ({ min, code, name, text, href: u(href), label })) };
  return `<div class="quiz" id="quiz" data-quiz="${t.id}">
    <div class="quiz__card quiz__intro" data-step="intro">
      <p class="eyebrow">${esc(t.title)} · ${t.q.length} питань</p>
      <h2 class="h2" style="font-size:clamp(1.6rem,1.2rem + 1.5vw,2.4rem)">Правила проходження тесту</h2>
      ${rules(t)}
      <div class="actions"><button type="button" class="btn btn--primary btn--lg js-quiz-start">Почати тест ${arrow()}</button></div>
    </div>
    <div class="quiz__card" data-step="run" hidden>
      <div class="quiz__meta"><span class="js-quiz-count">Питання 1 з ${t.q.length}</span><span class="js-quiz-timer" aria-hidden="true">00:00</span></div>
      <div class="quiz__progress" aria-hidden="true"><span class="js-quiz-bar" style="width:0%"></span></div>
      <div aria-live="polite"><p class="quiz__q js-quiz-q" lang="en"></p></div>
      <div class="quiz__opts js-quiz-opts" role="group" aria-label="Варіанти відповіді"></div>
      <div class="quiz__foot"><button type="button" class="btn btn--ghost btn--sm js-quiz-back">${icon('arrow-l')} Назад</button><span class="small muted">Не знаєте? Оберіть варіант, який здається найкращим</span></div>
    </div>
    <div class="quiz__card" data-step="result" hidden>
      <div class="result">
        <p class="eyebrow">Ваш результат</p>
        <div class="result__lvl"><b class="js-res-code">B1</b><span class="js-res-name">Intermediate</span></div>
        <p class="result__score js-res-score"></p>
        <p class="lead js-res-text" style="max-width:52ch"></p>
        <a class="link js-res-link" href="#">${arrow()}</a>
      </div>
      <div class="result__lead">
        <h3 class="h3">Отримайте безкоштовну консультацію методиста</h3>
        <p class="muted small">Тест орієнтовний: точний рівень за CEFR і план навчання методист визначить на безкоштовному демо-уроці.</p>
        ${leadForm({ type: 'test', who: t.id === 'kids' ? 'kid711' : '', context: '', title: '', cta: 'Записатися на демо-урок' })}
      </div>
      <div class="actions" style="justify-content:center"><button type="button" class="btn btn--ghost btn--sm js-quiz-restart">${icon('refresh')} Пройти ще раз</button></div>
    </div>
    <script type="application/json" id="quiz-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
  </div>`;
}

const head = (path, title, lead, crumbsList) => `<section class="phero phero--slim"><div class="container">${crumbs(crumbsList)}<div class="stack" style="--stack:1rem;max-width:780px"><p class="eyebrow">English Test! A1? B2?</p><h1 class="h1">${title}</h1><p class="lead">${lead}</p></div></div></section>`;

function chooser() {
  const body = [
    `<section class="phero"><div class="container">${crumbs([['test/', 'Тест рівня']])}
      <div class="phero__grid">
        <div class="phero__copy"><p class="eyebrow">English Test! A1? B2?</p><h1 class="h1">Онлайн-тест з англійської <span class="hl">безкоштовно</span></h1><p class="lead">Дізнайтеся свій рівень за міжнародною шкалою CEFR за 20–25 хвилин і отримайте рекомендацію, з якого курсу почати. Оберіть, який тест вам потрібен:</p>
          <div class="choose">
            <a class="choose__btn" href="${u('test/pupil-test/')}"><span class="chip chip--sun">Для дітей</span><b>Я молодше 12 років</b><span>${KIDS.q.length} простих питань · ~${KIDS.time} хв · Pre-A1 — A2</span><span class="link">Почати ${arrow()}</span></a>
            <a class="choose__btn" href="${u('test/adult/')}"><span class="chip chip--green">Для підлітків і дорослих</span><b>Я старше 12 років</b><span>${ADULT.q.length} питань · ~${ADULT.time} хв · A0 — C1</span><span class="link">Почати ${arrow()}</span></a>
          </div>
        </div>
        <div class="phero__visual">${img('test-cat', 'Кіт EnglisHouse зі знаком питання', { eager: true })}</div>
      </div>
    </div></section>`,
    `<section class="section"><div class="container">${sectionHead({ eyebrow: 'Why test', title: 'Що дає тест рівня', center: true })}${featGrid([['target', 'Точка старту', 'Розумієте, з якого рівня почати, і не витрачаєте час на те, що вже знаєте.'], ['chart', 'Шкала CEFR', 'Результат за міжнародною шкалою — так само оцінюють рівень на іспитах Cambridge.'], ['spark', 'Рекомендація курсу', 'Після тесту підкажемо програму під ваш рівень і мету.']])}</div></section>`,
    ctaSection({ ctx: 'Тест рівня', type: 'test-final', title: 'Хочете точний рівень і план навчання?', lead: 'На безкоштовному демо-уроці методист перевірить усі навички — і граматику, і говоріння — та підбере програму під вашу мету.' }),
  ].join('\n');
  return { body, schema: [crumbSchema([['test/', 'Тест рівня']])] };
}

function testPage(t, path) {
  const body = [
    head(path, `Онлайн-тест з англійської ${t.id === 'kids' ? '<span class="hl">для дітей</span>' : '<span class="hl">для дорослих</span>'}`, t.id === 'kids' ? 'Для дітей молодше 12 років. Прості питання з картинками-емодзі — батьки можуть читати питання разом з дитиною.' : 'Для підлітків від 12 років і дорослих. Питання від базового рівня до просунутого — відповідайте чесно, без словника.', [['test/', 'Тест рівня'], [path, t.title]]),
    `<section class="section" style="padding-top:2rem"><div class="container">${quizApp(t)}</div></section>`,
    `<script src="${asset('js/test.js')}" defer></script>`,
  ].join('\n');
  return { body, schema: [crumbSchema([['test/', 'Тест рівня'], [path, t.title]])] };
}

export default [
  { path: 'test/', title: 'Тест з англійської онлайн безкоштовно — рівень за CEFR | EnglisHouse', description: 'Безкоштовний онлайн-тест рівня англійської від EnglisHouse для дорослих і дітей: миттєвий результат за шкалою CEFR та рекомендація курсу.', render: chooser },
  { path: 'test/adult/', title: 'Тест з англійської для дорослих онлайн | EnglisHouse', description: 'Онлайн-тест рівня англійської для дорослих і підлітків від 12 років: 25 питань, ~20 хвилин, миттєвий результат від A0 до C1 за шкалою CEFR.', render: () => testPage(ADULT, 'test/adult/') },
  { path: 'test/pupil-test/', title: 'Тест з англійської для дітей онлайн | EnglisHouse', description: 'Онлайн-тест з англійської для дітей до 12 років: прості питання, миттєвий результат за шкалою CEFR (Pre-A1 — A2) і рекомендація курсу.', render: () => testPage(KIDS, 'test/pupil-test/') },
];
