import { u, icon, arrow, img, ctaBtn, uid } from '../lib/core.mjs';
import { pageHero, sectionHead, priceTabs, discountLadder, faqSection, ctaSection, featGrid, faqFor, crumbSchema, crumbs } from '../lib/components.mjs';
import { SITE, PRICES } from '../data/site.mjs';

// ---------- /price/ ----------
function pricePage() {
  const faq = faqSection(faqFor('price'), { cream: true });
  const keys = ['adults', 'school', 'exams', 'kids', 'speakA', 'speakK'];
  const body = [
    pageHero({
      crumbs: [['price/', 'Ціни']], eyebrow: 'Prices', title: 'Ціни на курси <span class="hl">англійської</span>',
      lead: 'Оберіть найоптимальніший варіант за ціною і форматом занять. Зручна оплата — пакетами від 5 занять.',
      facts: [['card', 'Карткою, Google Pay, Apple Pay'], ['gift', 'Знижки до 25% за пакет'], ['users', 'Сімейна знижка 5%']],
      image: 'lesson-choice', imageAlt: 'Ілюстрація: вибір формату навчання', card: true, who: '', ctx: 'Ціни', type: 'price-hero', secondary: { href: '#table', label: 'Дивитися ціни' },
    }),
    `<section class="section" id="table"><div class="container">
      ${sectionHead({ eyebrow: 'Online', title: 'Вартість одного заняття', lead: 'Оберіть, для кого навчання. Ціни в доларах за одне заняття у пакеті 5/10 занять, вже зі знижкою 10%.', split: true })}
      ${priceTabs(keys)}
    </div></section>`,
    `<section class="section section--cream" id="discounts"><div class="container">
      <div class="split" style="align-items:end">
        <div class="stack" style="--stack:1.1rem"><p class="eyebrow">Discounts</p><h2 class="h2">Любите навчатися вигідно?</h2>
          <p class="lead">Що більший пакет — то нижча ціна одного заняття.</p>
          <ul class="checks"><li>Гарантована знижка 10% на перший пакет навчання та при оплаті від 10 занять</li><li>Сімейна знижка 5% — для другого члена сім’ї</li><li>«Приведи друга» — грошовий бонус або знижка на пакет навчання тому, хто привів</li></ul>
          <p class="small muted">Знижки не сумуються з акційними пропозиціями та не накладаються одна на одну.</p>
          <div class="actions">${ctaBtn('Розрахувати вартість на демо-уроці', { type: 'price-disc' }, 'btn btn--primary')}</div>
        </div>
        ${discountLadder()}
      </div>
    </div></section>`,
    `<section class="section section--tight"><div class="container"><div class="cols-3">
      <a class="feat feat--link rv" href="${u('pay/')}"><span class="tile__ico">${icon('card')}</span><h3>Оплатити online</h3><p>Карткою українського банку. З іноземною карткою — за реквізитами (PLN / EUR / USD).</p><span class="link">Перейти до оплати ${arrow()}</span></a>
      <a class="feat feat--link rv" style="--d:.06s" href="${u('terms-of-service/')}"><span class="tile__ico">${icon('shield')}</span><h3>Умови навчання</h3><p>Перенесення занять, «заморожування» пакета, сертифікат школи.</p><span class="link">Читати умови ${arrow()}</span></a>
      <a class="feat feat--link rv" style="--d:.12s" href="${u('gift/')}"><span class="tile__ico">${icon('gift')}</span><h3>Подарунковий сертифікат</h3><p>Подаруйте навчання англійської — на будь-який курс і формат.</p><span class="link">Детальніше ${arrow()}</span></a>
    </div></div></section>`,
    faq.html,
    ctaSection({ ctx: 'Ціни', type: 'price-final', title: 'Не знаєте, який формат обрати?', lead: 'На безкоштовному демо-уроці методист визначить рівень, порадить формат і розрахує вартість курсу під вашу мету та розклад.' }),
  ].join('\n');
  return { body, schema: [faq.schema, crumbSchema([['price/', 'Ціни']])] };
}

// ---------- /pay/ ----------
function payPage() {
  const faq = faqSection(faqFor('pay'), { cream: true, title: 'Про оплату — відкрито' });
  const body = [
    `<section class="phero"><div class="container">${crumbs([['pay/', 'Оплатити online']])}
      <div class="pay">
        <div class="stack" style="--stack:1.25rem">
          <p class="eyebrow">Payment</p>
          <h1 class="h1">Оплатити <span class="hl">online</span></h1>
          <p class="lead">Оплачуйте заняття та методичні матеріали онлайн через захищену платіжну сторінку WayForPay.</p>
          <ul class="checks"><li>Оплата приймається з карток українських банків</li><li>Більшу частину комісії за переказ школа бере на себе — для вас лише 1% від суми</li><li>Помісячна оплата: за 2 місяці — знижка 10%, за 3 місяці — 15%</li></ul>
        </div>
        <div class="pay__card">
          <span class="pay__ico">${icon('card')}</span>
          <h2 class="h3">Оплата карткою</h2>
          <p class="muted">Картка українського банку, Google Pay або Apple Pay</p>
          <a class="btn btn--primary btn--lg btn--block" href="${SITE.payUrl}" target="_blank" rel="noopener">Перейти до оплати ${arrow()}</a>
          <div class="note-box">${icon('info')}<span>Іноземна картка? Оплата за реквізитами на закордонний рахунок (PLN / EUR / USD). Напишіть менеджеру в Telegram <a class="link" href="${SITE.telegramManager}" target="_blank" rel="noopener">@Englis_House</a>.</span></div>
          <p class="small muted">Оплачуючи навчання, ви погоджуєтесь з <a class="link" href="${u('terms-of-service/')}">умовами надання послуг</a>.</p>
        </div>
      </div>
    </div></section>`,
    faq.html,
    ctaSection({ ctx: 'Оплата', type: 'pay-final', title: 'Ще не навчаєтесь у нас?', lead: 'Почніть з безкоштовного демо-уроку: визначимо рівень, підберемо викладача і формат, а оплату — зручними пакетами.' }),
  ].join('\n');
  return { body, schema: [faq.schema, crumbSchema([['pay/', 'Оплатити online']])] };
}

// ---------- /terms-of-service/ ----------
const DISCOUNTS = (parent) => ['Гарантована знижка 10% на оплату першого пакета навчання', 'При оплаті за 10 занять і більше одним платежем — знижка 10%', 'При оплаті за 25 занять одним платежем — знижка 15%', 'При оплаті за 50 занять одним платежем — знижка 25%', 'Сімейна знижка — при відвідуванні другим членом сім’ї — 5%', `«Приведи друга${parent ? ' (одного з батьків)' : ''}» — грошовий бонус або знижка на пакет навчання тому, хто привів`];
const FREEZE = '«Заморозити» залишок коштів на наступний курс можна у разі припинення навчання з поважних причин (за попередньою заявкою). Розклад може не зберегтися до відновлення навчання. «Заморожування» коштів дійсне 6 місяців від дати заявки.';
function termsBlock(kind) {
  const parent = kind !== 'adults';
  const li = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
  return `<h2>Оплата</h2>${li(['Передоплата за навчання відбувається перед першим заняттям. Оплата за наступний пакет — мінімум за добу до запланованого заняття.', 'Оплата здійснюється заздалегідь пакетами по 5–10 і більше занять.'])}
  <h2>Знижки</h2><p>Знижки не підсумовуються з акційними пропозиціями та одна на одну не накладаються.</p>${li(DISCOUNTS(parent))}
  <h2>Матеріали, платформа, дані</h2>${li([...(kind === 'kids' ? [] : [`У вартість курсу входить користування <a class="link" href="${SITE.platform}" target="_blank" rel="noopener">онлайн-платформою</a>.`]), `Методичні друковані матеріали сплачуються додатково за потреби (за бажанням).${kind === 'kids' ? '' : ' В електронному форматі матеріали доступні на платформі в розділі «Матеріали».'}`, 'Школа залишає за собою право здійснювати фото- та відеозаписи онлайн-занять і розміщувати їх на своєму сайті та в соцмережах.', 'Контактні дані слухачів використовуються тільки школою з метою комунікації та інформування.'])}
  <h2>Пропуски: індивідуальне навчання</h2>${li(['З об’єктивних причин слухач має право скасувати заняття і обов’язково відпрацювати його протягом 30 днів без перерахунку вартості. Про скасування потрібно повідомити за день до заняття.', `Якщо слухач${parent ? ' (його батьки)' : ''} не попереджає мінімум за 24 години про відсутність і не підключається за розкладом — заняття вважається проведеним і оплачується в розмірі 100%.`, FREEZE])}
  <h2>Пропуски: групове навчання</h2>${li(['Якщо слухач пропустив групове заняття, йому надсилається відеозапис заняття для ознайомлення з матеріалом. Перерахунок вартості не здійснюється.', FREEZE])}
  ${kind === 'adults' ? `<h2>Сертифікат школи наприкінці курсу</h2><p>В електронному форматі або друкована версія поштою. Умови отримання:</p>${li(['Щомісячна відвідуваність протягом курсу — 75% і вище (контролює методист онлайн-навчання).', 'Щомісячне тестування за програмою — 75% і вище (організовує і перевіряє викладач).', 'Підсумкове тестування — 75% і вище (організовує викладач, перевіряє методист онлайн-навчання).', 'Сертифікат видається за відсутності заборгованості за курс.'])}` : ''}`;
}
function termsPage() {
  const faq = faqSection(faqFor('terms-of-service'), { cream: true });
  const id = uid('terms');
  const tabs = [['adults', 'Для дорослих'], ['school', 'Для школярів'], ['kids', 'Для малюків']];
  const body = [
    `<section class="phero phero--slim"><div class="container">${crumbs([['terms-of-service/', 'Умови надання послуг']])}<div class="stack" style="--stack:1rem;max-width:760px"><p class="eyebrow">Terms</p><h1 class="h1">Умови надання послуг</h1><p class="lead">Прозорі правила оплати, знижок, перенесення занять і отримання сертифіката — для кожного напряму навчання.</p></div></div></section>`,
    `<section class="section"><div class="container">
      <div class="js-tabs">
        <div class="tabs" role="tablist" aria-label="Напрям навчання">${tabs.map(([k, l], i) => `<button class="tab" role="tab" type="button" id="${id}-t-${k}" aria-controls="${id}-p-${k}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${l}</button>`).join('')}</div>
        ${tabs.map(([k, l], i) => `<div class="tabpanel doc mt-3" role="tabpanel" id="${id}-p-${k}" aria-labelledby="${id}-t-${k}"${i === 0 ? '' : ' hidden'}><p class="eyebrow">Англійська онлайн ${l.toLowerCase().replace('для ', 'для ')}</p>${termsBlock(k)}</div>`).join('')}
      </div>
      <div class="banner banner--dark mt-5 rv"><div class="stack" style="--stack:1rem"><p class="big-quote" style="color:#fff">EnglisHouse — офіційний сертифікований центр з підготовки до Cambridge Exams</p><div class="actions"><a class="btn btn--primary" href="${u('pay/')}">${icon('card')} Оплатити зараз</a><a class="btn btn--ghost" href="${u('price/')}">Ціни</a></div></div></div>
    </div></section>`,
    faq.html,
  ].join('\n');
  return { body, schema: [faq.schema, crumbSchema([['terms-of-service/', 'Умови надання послуг']])] };
}

export default [
  { path: 'price/', title: 'Ціни на курси англійської онлайн — від 11 $ за заняття | EnglisHouse', description: 'Вартість онлайн-курсів англійської в EnglisHouse для дорослих, школярів і малюків: міні-група, індивідуально, з носієм мови, підготовка до іспитів. Знижки до 25%, сімейна знижка 5%.', render: pricePage },
  { path: 'pay/', title: 'Оплатити навчання online | EnglisHouse', description: 'Онлайн-оплата курсів англійської EnglisHouse карткою українського банку через WayForPay. Для іноземних карток — оплата за реквізитами (PLN / EUR / USD).', render: payPage },
  { path: 'terms-of-service/', title: 'Умови надання послуг | EnglisHouse', description: 'Умови навчання в EnglisHouse: оплата пакетами, система знижок, перенесення й відпрацювання занять, «заморожування» пакета, сертифікат школи.', render: termsPage },
];
