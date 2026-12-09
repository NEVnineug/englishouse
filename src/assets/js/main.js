/* EnglisHouse — site interactions (vanilla, no dependencies) */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } },
  };
  const lockScroll = (on) => { document.documentElement.style.overflow = on ? 'hidden' : ''; };

  /* ---------- UTM capture (persist first-touch for the session) ---------- */
  const params = new URLSearchParams(location.search);
  ['utm_source', 'utm_medium', 'utm_campaign'].forEach((k) => {
    const v = params.get(k);
    if (v) { try { sessionStorage.setItem(k, v); } catch (e) { /* */ } }
  });
  const utm = (k) => { try { return sessionStorage.getItem(k) || ''; } catch (e) { return ''; } };

  /* ---------- Promo bar ---------- */
  const promo = $('#promo');
  if (promo) {
    const key = 'eh-promo-' + promo.dataset.promo;
    if (store.get(key)) promo.hidden = true;
    $('.promo__close', promo)?.addEventListener('click', () => { promo.hidden = true; store.set(key, '1'); });
  }

  /* ---------- Header state ---------- */
  const header = $('#header');
  const mbar = $('#mbar');
  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 8);
    mbar?.classList.toggle('is-on', y > 520);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Desktop dropdowns ---------- */
  const drops = $$('[data-drop]');
  const closeDrops = (except) => drops.forEach((d) => { if (d !== except) { d.classList.remove('is-open'); $('button', d)?.setAttribute('aria-expanded', 'false'); } });
  drops.forEach((d) => {
    const btn = $('button', d);
    let t;
    const open = () => { clearTimeout(t); closeDrops(d); d.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); };
    const close = () => { t = setTimeout(() => { d.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); }, 160); };
    btn.addEventListener('click', () => (d.classList.contains('is-open') ? (d.classList.remove('is-open'), btn.setAttribute('aria-expanded', 'false')) : open()));
    d.addEventListener('mouseenter', () => { if (matchMedia('(hover: hover)').matches) open(); });
    d.addEventListener('mouseleave', () => { if (matchMedia('(hover: hover)').matches) close(); });
    d.addEventListener('focusout', (e) => { if (!d.contains(e.relatedTarget)) close(); });
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('[data-drop]')) closeDrops(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { const open = drops.find((d) => d.classList.contains('is-open')); if (open) { closeDrops(); $('button', open).focus(); } } });

  /* ---------- Mobile nav ---------- */
  const burger = $('.burger');
  const mnav = $('#mnav');
  const setMnav = (on) => {
    if (!mnav) return;
    mnav.classList.toggle('is-open', on);
    mnav.setAttribute('aria-hidden', String(!on));
    burger?.setAttribute('aria-expanded', String(on));
    lockScroll(on);
    if (on) setTimeout(() => $('.js-mnav-close', mnav)?.focus(), 50); else burger?.focus();
  };
  if (mnav) mnav.inert = true;
  burger?.addEventListener('click', () => { mnav.inert = false; setMnav(true); });
  $('.js-mnav-close')?.addEventListener('click', () => { setMnav(false); mnav.inert = true; });
  mnav?.addEventListener('keydown', (e) => { if (e.key === 'Escape') { setMnav(false); mnav.inert = true; } });
  $$('a', mnav || document.createElement('div')).forEach((a) => a.addEventListener('click', () => { setMnav(false); mnav.inert = true; }));

  /* ---------- Dialogs ---------- */
  const openDialog = (dlg) => { if (!dlg) return; if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', ''); lockScroll(true); };
  const closeDialog = (dlg) => { if (!dlg) return; if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open'); };
  $$('dialog.modal').forEach((dlg) => {
    dlg.addEventListener('close', () => lockScroll(false));
    dlg.addEventListener('click', (e) => { if (e.target === dlg) closeDialog(dlg); });
    $$('.js-close', dlg).forEach((b) => b.addEventListener('click', () => closeDialog(dlg)));
  });

  /* ---------- Lead modal triggers ---------- */
  const leadModal = $('#lead-modal');
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-lead]');
    if (!t || !leadModal) return;
    e.preventDefault();
    if (mnav?.classList.contains('is-open')) { setMnav(false); mnav.inert = true; }
    resetModalForm();
    const f = $('form', leadModal);
    $('[name="form_type"]', f).value = t.dataset.type || 'modal';
    $('[name="context"]', f).value = t.dataset.ctx || '';
    const ctxEl = $('.form__context', f);
    ctxEl.textContent = t.dataset.ctx ? '✓ ' + t.dataset.ctx : '';
    $('#lead-modal-title').textContent = t.dataset.title ? t.dataset.title : 'Запис на безкоштовний демо-урок';
    if (t.dataset.who) { const r = $(`[name="age_group"][value="${t.dataset.who}"]`, f); if (r) r.checked = true; }
    openDialog(leadModal);
    setTimeout(() => { const first = t.dataset.who ? $('[name="name"]', f) : $('[name="age_group"]', f); first?.focus({ preventScroll: true }); }, 60);
  });
  let modalTpl = null;
  function resetModalForm() {
    const box = $('.modal__box', leadModal);
    if (!modalTpl) modalTpl = $('form', leadModal)?.cloneNode(true);
    const current = $('form', box) || $('.form-ok', box);
    if (current && modalTpl) { const fresh = modalTpl.cloneNode(true); fresh.removeAttribute('data-bound'); current.replaceWith(fresh); bindForm(fresh); }
    return $('form', box);
  }

  /* ---------- Lead forms ---------- */
  const endpoint = document.body.dataset.endpoint || '';
  const phoneOk = (v) => v.replace(/\D/g, '').length >= 9;
  function validate(form) {
    let ok = true;
    const name = $('[name="name"]', form);
    const phone = $('[name="phone"]', form);
    const set = (el, bad) => { const f = el.closest('.field, .seg'); f?.classList.toggle('is-invalid', bad); el.setAttribute('aria-invalid', String(bad)); if (bad) ok = false; };
    if (name) set(name, name.value.trim().length < 2);
    if (phone) set(phone, !phoneOk(phone.value));
    const ageSel = $('select[name="age_group"]', form);
    if (ageSel) set(ageSel, !ageSel.value);
    const ageRad = $$('input[type="radio"][name="age_group"]', form);
    if (ageRad.length) { const bad = !ageRad.some((r) => r.checked); const seg = ageRad[0].closest('.seg'); seg.classList.toggle('is-invalid', bad); if (bad) ok = false; }
    return ok;
  }
  function bindForm(form) {
    if (form.dataset.bound) return;
    form.dataset.bound = '1';
    const phone = $('[name="phone"]', form);
    phone?.addEventListener('focus', () => { if (!phone.value) phone.value = '+380 '; });
    phone?.addEventListener('blur', () => { if (phone.value.trim() === '+380') phone.value = ''; });
    form.addEventListener('input', (e) => { const f = e.target.closest('.field, .seg'); if (f?.classList.contains('is-invalid')) { f.classList.remove('is-invalid'); } });
    form.addEventListener('change', (e) => { const f = e.target.closest('.seg'); f?.classList.remove('is-invalid'); });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!validate(form)) { $('.is-invalid input, .is-invalid select', form)?.focus(); return; }
      if ($('[name="website"]', form)?.value) return; // honeypot
      $('[name="page"]', form).value = location.href;
      ['utm_source', 'utm_medium', 'utm_campaign'].forEach((k) => { const el = $(`[name="${k}"]`, form); if (el) el.value = utm(k); });
      const btn = $('[type="submit"]', form);
      btn.classList.add('is-loading'); btn.disabled = true;
      $('.form-err', form)?.remove();
      const data = new FormData(form);
      try {
        if (endpoint) {
          const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
          if (!res.ok) throw new Error('HTTP ' + res.status);
        } else {
          // Demo mode: no backend configured (see README → "Підключення форм").
          await new Promise((r) => setTimeout(r, 650));
          console.info('[EnglisHouse] Lead (demo mode):', Object.fromEntries(data.entries()));
        }
        if (window.dataLayer) window.dataLayer.push({ event: 'lead', form_type: data.get('form_type') });
        const ok = $('#tpl-ok').content.firstElementChild.cloneNode(true);
        form.replaceWith(ok);
        ok.setAttribute('tabindex', '-1'); ok.focus({ preventScroll: false });
      } catch (err) {
        btn.classList.remove('is-loading'); btn.disabled = false;
        const p = document.createElement('p');
        p.className = 'form-err'; p.setAttribute('role', 'alert');
        p.innerHTML = 'Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте: <a href="tel:+380675399149">+38 (067) 539 91 49</a>';
        btn.after(p);
      }
    });
  }
  if (leadModal) modalTpl = $('form', leadModal).cloneNode(true);
  $$('form.js-lead').forEach(bindForm);

  /* ---------- Tabs ---------- */
  $$('.js-tabs').forEach((root) => {
    const tabs = $$('[role="tab"]', root);
    const select = (tab) => {
      tabs.forEach((t) => { const on = t === tab; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; const p = document.getElementById(t.getAttribute('aria-controls')); if (p) p.hidden = !on; });
      tab.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', (e) => {
        const k = e.key; let n = null;
        if (k === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        if (k === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (k === 'Home') n = tabs[0];
        if (k === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); n.focus(); select(n); }
      });
    });
  });

  /* ---------- Carousels ---------- */
  $$('.js-carousel').forEach((c) => {
    const track = $('.carousel__track', c);
    const wrap = c.closest('section') || document;
    const prev = $('.js-prev', wrap), next = $('.js-next', wrap);
    const step = () => (track.firstElementChild?.getBoundingClientRect().width || 300) + 16;
    const update = () => {
      if (!prev || !next) return;
      prev.disabled = track.scrollLeft < 8;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
    };
    prev?.addEventListener('click', () => track.scrollBy({ left: -step() * (innerWidth > 1000 ? 2 : 1), behavior: 'smooth' }));
    next?.addEventListener('click', () => track.scrollBy({ left: step() * (innerWidth > 1000 ? 2 : 1), behavior: 'smooth' }));
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  });

  /* ---------- Teacher modal ---------- */
  const tdataEl = $('#teacher-data');
  const tmodal = $('#teacher-modal');
  if (tdataEl && tmodal) {
    const data = JSON.parse(tdataEl.textContent);
    const base = (document.querySelector('link[rel="stylesheet"]').getAttribute('href') || '').replace(/css\/main\.css$/, '');
    const esc = (s) => String(s || '').replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
    const render = (slug) => {
      const t = data[slug]; if (!t) return;
      $('.js-tm', tmodal).innerHTML = `<div class="tmodal">
        <div class="stack" style="--stack:1rem"><div class="tmodal__photo"><img src="${base}img/teachers/${t.p}" alt="${esc(t.n)}" width="245" height="245"></div>
          <dl>${t.e ? `<div><dt>Освіта</dt><dd>${esc(t.e)}</dd></div>` : ''}${t.s ? `<div><dt>Досвід</dt><dd>Викладає з ${t.s} року</dd></div>` : ''}${t.c ? `<div><dt>Сертифікат</dt><dd>${esc(t.c)}</dd></div>` : ''}${t.t ? `<div><dt>Тренінги</dt><dd>${esc(t.t)}</dd></div>` : ''}</dl></div>
        <div class="stack" style="--stack:1.1rem"><div style="display:flex;gap:.75rem;align-items:center"><h2 class="h2" id="tm-name" style="font-size:2rem">${esc(t.n)}</h2><span class="badge-level">${esc(t.l)}</span></div>
          <p class="tmodal__quote">${esc(t.q)}</p>
          <ul class="checks small">${(t.a || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
          ${t.k && t.k.length ? `<div><p class="xs muted" style="font-weight:700;letter-spacing:.1em;text-transform:uppercase;margin-bottom:.5rem">Викладає</p><div class="chips">${t.k.map((k) => `<span class="chip chip--green">${esc(k)}</span>`).join('')}</div></div>` : ''}
          <div class="actions"><button type="button" class="btn btn--primary" data-lead data-type="teacher" data-ctx="Хочу займатися з викладачем: ${esc(t.n)}">Записатися на урок · ${esc(t.n)}</button></div>
        </div></div>`;
      openDialog(tmodal);
    };
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-teacher]');
      if (b) { render(b.dataset.teacher); history.replaceState(null, '', '#' + b.dataset.teacher); }
    });
    tmodal.addEventListener('close', () => { if (location.hash) history.replaceState(null, '', location.pathname + location.search); });
    // Lead buttons inside teacher modal: close it first
    tmodal.addEventListener('click', (e) => { if (e.target.closest('[data-lead]')) closeDialog(tmodal); }, true);
    if (location.hash && data[location.hash.slice(1)]) render(location.hash.slice(1));
  }

  /* ---------- Teacher filters ---------- */
  $$('.js-filters').forEach((row) => {
    const grid = document.getElementById(row.dataset.target);
    const count = document.getElementById(row.dataset.counter);
    $$('.filter', row).forEach((b) => b.addEventListener('click', () => {
      $$('.filter', row).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const f = b.dataset.filter;
      let n = 0;
      $$('[data-courses]', grid).forEach((card) => { const show = f === 'all' || card.dataset.courses.split('|').includes(f); card.hidden = !show; if (show) n++; });
      if (count) count.textContent = n;
    }));
  });

  /* ---------- Reveal on scroll ---------- */
  const rv = $$('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach((el) => io.observe(el));
  } else rv.forEach((el) => el.classList.add('is-in'));

  /* ---------- Counters ---------- */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const counters = $$('[data-count]');
  if (counters.length && 'IntersectionObserver' in window && !reduce) {
    const fmt = (n) => n.toLocaleString('uk-UA').replace(/ /g, ' ');
    const io2 = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      io2.unobserve(en.target);
      const el = en.target; const target = +el.dataset.count; const sup = el.querySelector('sup')?.outerHTML || '';
      const t0 = performance.now(); const dur = 1400;
      const tick = (t) => { const p = Math.min(1, (t - t0) / dur); const e = 1 - Math.pow(1 - p, 3); el.innerHTML = fmt(Math.round(target * e)) + sup; if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }), { threshold: 0.5 });
    counters.forEach((c) => io2.observe(c));
  }
})();
