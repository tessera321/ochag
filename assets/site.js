// Очаг — поведение публичного сайта
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // меню на узких экранах
  const top = $('.site-top'), burger = $('.st-burger');
  if (burger) burger.addEventListener('click', () => {
    const open = top.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && top && top.classList.contains('open')) burger.click(); });

  // как движется заявка: изразцы разгораются по очереди, один раз
  const steps = $('.steps6');
  if (steps) {
    const lis = $$('li', steps);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const run = () => lis.forEach((li, i) => setTimeout(() => li.classList.add('on'), reduce ? 0 : 260 * i));
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { run(); io.disconnect(); } }, { threshold: 0.5 });
      io.observe(steps);
    } else run();
  }

  // фильтр новостей
  const ff = $('.feed-filter');
  if (ff) ff.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    $$('.chip', ff).forEach(x => x.setAttribute('aria-pressed', x === b));
    const k = b.dataset.k;
    $$('.news').forEach(n => { n.hidden = k !== 'all' && n.dataset.k !== k; });
  });

  // формы прототипа: ничего не отправляют
  $$('form.form').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); if (f.reportValidity()) f.classList.add('sent'); }));

  // фасад дома
  const CONNECTED = new Set(); for (let i = 1; i <= 900; i++) if ((i * 37) % 100 < 35) CONNECTED.add(i);
  const hp = $('#house-pic');
  if (hp && window.drawHouse) drawHouse(hp, { entrances: 9, floors: 20, perFloor: 5, firstFloor: 2, outages: [{ entrance: 3 }], works: [{ entrance: 7 }], connected: CONNECTED });
  const hs = $('#house-sel');
  if (hs && window.drawHouse) {
    const INFO = {
      1: 'Подъезд 1 · кв. 1–100 · офис «Очага» на первом этаже', 2: 'Подъезд 2 · кв. 101–200', 3: 'Подъезд 3 · кв. 201–300 · сегодня до 18:00 нет горячей воды',
      4: 'Подъезд 4 · кв. 301–400', 5: 'Подъезд 5 · кв. 401–500', 6: 'Подъезд 6 · кв. 501–600',
      7: 'Подъезд 7 · кв. 601–700 · идёт ремонт лифта', 8: 'Подъезд 8 · кв. 701–800', 9: 'Подъезд 9 · кв. 801–900'
    };
    const out = $('#ent-info');
    const draw = sel => {
      drawHouse(hs, { entrances: 9, floors: 20, perFloor: 5, firstFloor: 2, outages: [{ entrance: 3 }], works: [{ entrance: 7 }], connected: CONNECTED, selected: sel, onSelect: draw });
      hs.querySelectorAll('.ent-nums button').forEach(b => b.addEventListener('click', () => draw(+b.dataset.ent)));
      if (out) out.textContent = INFO[sel] || '';
    };
    draw(3);
  }
})();
