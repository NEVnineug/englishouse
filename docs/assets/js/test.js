/* EnglisHouse — client-side placement test (CEFR). No dependencies. */
(() => {
  const root = document.getElementById('quiz');
  const dataEl = document.getElementById('quiz-data');
  if (!root || !dataEl) return;
  const D = JSON.parse(dataEl.textContent);
  const $ = (s) => root.querySelector(s);
  const steps = { intro: $('[data-step="intro"]'), run: $('[data-step="run"]'), result: $('[data-step="result"]') };
  const KEYS = ['A', 'B', 'C', 'D'];
  let order = [];
  let answers = [];
  let i = 0;
  let t0 = 0;
  let timer = 0;

  // Shuffle options once per run; the first option in data is the correct one.
  const shuffle = (a) => { const r = a.slice(); for (let k = r.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [r[k], r[j]] = [r[j], r[k]]; } return r; };

  function show(name) {
    Object.entries(steps).forEach(([k, el]) => { el.hidden = k !== name; });
    const top = root.getBoundingClientRect().top + window.scrollY - 110;
    if (window.scrollY > top) window.scrollTo({ top, behavior: 'smooth' });
  }

  function tick() {
    const s = Math.floor((Date.now() - t0) / 1000);
    $('.js-quiz-timer').textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function render() {
    const q = D.q[i];
    $('.js-quiz-count').textContent = `Питання ${i + 1} з ${D.q.length}`;
    $('.js-quiz-bar').style.width = `${(i / D.q.length) * 100}%`;
    const qEl = $('.js-quiz-q');
    qEl.innerHTML = '';
    q.t.split('___').forEach((part, k, arr) => {
      qEl.append(document.createTextNode(part));
      if (k < arr.length - 1) { const gap = document.createElement('span'); gap.className = 'gap'; gap.setAttribute('aria-label', 'пропуск'); qEl.append(gap); }
    });
    const box = $('.js-quiz-opts');
    box.innerHTML = '';
    order[i].forEach((opt, k) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'opt' + (answers[i] === opt ? ' is-picked' : '');
      b.setAttribute('aria-pressed', answers[i] === opt ? 'true' : 'false');
      b.lang = 'en';
      b.innerHTML = `<span class="opt__k" aria-hidden="true">${KEYS[k]}</span><span></span>`;
      b.lastChild.textContent = opt;
      b.addEventListener('click', () => pick(opt, b));
      box.append(b);
    });
    $('.js-quiz-back').disabled = i === 0;
    const first = box.querySelector('.opt');
    if (first && document.activeElement && root.contains(document.activeElement)) first.focus({ preventScroll: true });
  }

  function pick(opt, btn) {
    answers[i] = opt;
    root.querySelectorAll('.opt').forEach((b) => { b.classList.toggle('is-picked', b === btn); b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
    root.querySelectorAll('.opt').forEach((b) => { b.disabled = true; });
    setTimeout(() => {
      if (i < D.q.length - 1) { i += 1; render(); } else finish();
    }, 280);
  }

  function finish() {
    clearInterval(timer);
    const score = D.q.reduce((s, q, k) => s + (answers[k] === q.o[0] ? 1 : 0), 0);
    const lvl = D.levels.filter((l) => score >= l.min).pop() || D.levels[0];
    $('.js-res-code').textContent = lvl.code;
    $('.js-res-name').textContent = lvl.name;
    $('.js-res-score').textContent = `Правильних відповідей: ${score} з ${D.q.length}`;
    $('.js-res-text').textContent = lvl.text;
    const link = $('.js-res-link');
    link.href = lvl.href;
    link.firstChild && link.firstChild.nodeType === 3 ? (link.firstChild.textContent = `Рекомендуємо: ${lvl.label} `) : link.prepend(document.createTextNode(`Рекомендуємо: ${lvl.label} `));
    const form = steps.result.querySelector('form');
    if (form) {
      const ctx = `Тест рівня (${D.id === 'kids' ? 'діти' : 'дорослі'}): ${lvl.code} ${lvl.name}, ${score}/${D.q.length}`;
      const c = form.querySelector('[name="context"]');
      if (c) c.value = ctx;
      const p = form.querySelector('.form__context');
      if (p) p.textContent = `Ваш результат: ${lvl.code} · ${lvl.name}`;
    }
    try { sessionStorage.setItem('eh_test', JSON.stringify({ code: lvl.code, score, total: D.q.length })); } catch (e) { /* storage may be blocked */ }
    show('result');
    $('.js-res-code').closest('.result__lvl').focus?.();
  }

  function start() {
    order = D.q.map((q) => shuffle(q.o));
    answers = [];
    i = 0;
    t0 = Date.now();
    clearInterval(timer);
    timer = setInterval(tick, 1000);
    tick();
    show('run');
    render();
    root.querySelector('.opt')?.focus({ preventScroll: true });
  }

  $('.js-quiz-start').addEventListener('click', start);
  $('.js-quiz-restart').addEventListener('click', start);
  $('.js-quiz-back').addEventListener('click', () => { if (i > 0) { i -= 1; render(); } });
  root.addEventListener('keydown', (e) => {
    if (steps.run.hidden) return;
    const k = KEYS.indexOf(e.key.toUpperCase());
    if (k > -1) { const b = root.querySelectorAll('.opt')[k]; if (b && !b.disabled) { e.preventDefault(); b.click(); } }
  });
})();
