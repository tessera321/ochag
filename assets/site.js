// Очаг — поведение публичного сайта
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const TEL = '+7 (495) 000-00-00';
  const TEL_HREF = 'tel:+74950000000';

  // меню на узких экранах
  const top = $('.site-top'), burger = $('.st-burger');
  if (burger) burger.addEventListener('click', () => {
    const open = top.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && top && top.classList.contains('open')) burger.click(); });

  // «Что случилось?» — ситуация → ответ
  const SIT = {
    leak: { c: '--cat-plumb', cat: 'Сантехника', urgent: true, icon: 'drop', title: 'Течёт вода',
      steps: ['Перекройте кран на стояке — обычно он в санузле, у самой трубы.', 'Течёт сверху — позвоните соседям и в аварийную, не ждите.', 'Подставьте таз и снимите место на телефон — фото поможет мастеру.'],
      who: 'Аварийная служба «Очага»', when: 'Отвечаем сразу, выезжаем в течение часа', memo: 'zhitelyam.html#leak' },
    power: { c: '--cat-electric', cat: 'Электрика', urgent: true, icon: 'bolt', title: 'Нет света',
      steps: ['Загляните в щиток квартиры: выбило автомат — поднимите его один раз.', 'Нет света у соседей по этажу — звоните в аварийную.', 'Этажный щит не открывайте сами: там напряжение всего подъезда.'],
      who: 'Электрик аварийной службы', when: 'Отвечаем сразу, выезжаем в течение часа', memo: 'zhitelyam.html#power' },
    lift: { c: '--cat-lift', cat: 'Лифт', urgent: true, icon: 'lift', title: 'Лифт',
      steps: ['Застряли — нажмите кнопку связи с диспетчером в кабине и ждите, не открывайте двери сами.', 'Лифт стоит или шумит — оставьте заявку, укажите подъезд.', 'Видите, что в кабине кто-то застрял, — звоните в аварийную.'],
      who: 'Лифтовая служба', when: 'Застрявших освобождают в первую очередь', memo: 'zhitelyam.html#lift' },
    heat: { c: '--cat-heat', cat: 'Отопление', urgent: false, icon: 'heat', title: 'Холодно дома',
      steps: ['Проверьте, открыт ли кран на батарее и нет ли воздуха — верх холодный, низ тёплый.', 'Потрогайте стояк: холодный стояк — это к нам, по всему стояку.', 'Оставьте заявку — мастер замерит температуру и составит акт.'],
      who: 'Сантехник участка', when: 'Придёт в выбранное вами окно', memo: 'zhitelyam.html#heat' },
    door: { c: '--cat-door', cat: 'Домофон и въезд', urgent: false, icon: 'door', title: 'Домофон и шлагбаум',
      steps: ['Брелок перестал открывать — оставьте заявку, перепрограммируем.', 'Гостю на машине нужен пропуск — оформите его в приложении «Вездеход».', 'Сломалась дверь подъезда или доводчик — заявка с фото.'],
      who: 'Мастер участка', when: 'В течение дня', memo: 'zhitelyam.html#propusk' },
    clean: { c: '--cat-clean', cat: 'Уборка', urgent: false, icon: 'broom', title: 'Грязно или мусор',
      steps: ['Напишите, где: подъезд, этаж, лифт или двор.', 'Приложите фото — так уборщица участка сразу поймёт, что нужно.', 'Крупный мусор и старая мебель — вывозим по графику, см. страницу дома.'],
      who: 'Уборщица участка', when: 'В тот же день', memo: 'dom-solovyova-2.html#uborka' },
    bill: { c: '--cat-other', cat: 'Квитанции', urgent: false, icon: 'receipt', title: 'Вопрос по квитанции',
      steps: ['Единый платёжный документ (ЕПД) присылает МосОблЕИРЦ — там же передают показания.', 'Квитанция «Очага» приходит в почтовый ящик отдельно.', 'Сумма вызывает вопрос — сфотографируйте квитанцию и напишите нам.'],
      who: 'Бухгалтерия «Очага»', when: 'Ответим в течение рабочего дня', memo: 'oplata.html', cta: { t: 'Задать вопрос', h: 'kontakty.html#napisat' } },
    other: { c: '--cat-other', cat: 'Другое', urgent: false, icon: 'dots', title: 'Другое',
      steps: ['Шумят соседи, неправильно припарковались, есть идея для двора — пишите.', 'Опишите своими словами и, если можно, приложите фото.', 'Каждое обращение получает номер — его статус видно в кабинете.'],
      who: 'Диспетчер «Очага»', when: 'Ответим в течение рабочего дня', memo: 'kontakty.html' }
  };
  const ans = $('#answer');
  function render(key, animate) {
    const s = SIT[key]; if (!s || !ans) return;
    ans.style.setProperty('--c', `var(${s.c})`);
    const btns = s.urgent
      ? `<a class="btn btn-danger" href="${TEL_HREF}"><svg class="icon s"><use href="#i-phone"/></svg>Позвонить в аварийную</a><a class="btn btn-fire" href="app.html#new"><svg class="icon s"><use href="#i-camera"/></svg>Заявка с фото</a>`
      : `<a class="btn btn-fire" href="${s.cta ? s.cta.h : 'app.html#new'}">${s.cta ? s.cta.t : 'Вызвать мастера'}</a>`;
    ans.innerHTML = `
      <div class="ans-top"><span class="tag ans-cat">${s.cat}</span>${s.urgent ? '<span class="tag tag-red">Срочно — звоните</span>' : '<span class="tag tag-mute">Обычная заявка</span>'}</div>
      <h2>${s.title}</h2>
      <div><h3>Что сделать сейчас</h3><ol class="ans-steps">${s.steps.map(x => `<li>${x}</li>`).join('')}</ol></div>
      <div class="ans-who"><svg class="icon"><use href="#i-clock"/></svg><b>${s.who}</b><span>${s.when} · <i>срок — пример</i></span></div>
      <div><div class="btns">${btns}</div><a class="ans-link" href="${s.memo}">Подробная памятка <svg class="icon xs"><use href="#i-right"/></svg></a></div>`;
    if (animate) { ans.classList.remove('swap'); void ans.offsetWidth; ans.classList.add('swap'); }
  }
  const sits = $$('.sit');
  sits.forEach(b => b.addEventListener('click', () => {
    sits.forEach(x => x.setAttribute('aria-pressed', x === b));
    render(b.dataset.sit, true);
    if (matchMedia('(max-width: 1023px)').matches) ans.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }));
  if (ans) render(($('.sit[aria-pressed="true"]') || {}).dataset?.sit || 'leak', false);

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
