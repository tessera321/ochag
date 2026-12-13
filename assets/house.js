// Фасад дома из изразцов: одна квартира — один изразец.
// drawHouse(el, { entrances, floors, perFloor, firstFloor, myFlat, myStep, outages, works, heat, selected, onSelect })
// myStep — шаг активной заявки жителя (0–5): изразец его квартиры «разогревается» вместе со статусом.
window.drawHouse = function (el, o) {
  const E = o.entrances || 9, F = o.floors || 20, P = o.perFloor || 5, first = o.firstFloor || 2;
  const tile = 10, gap = 2, egap = 7, roof = 10, ground = 14;
  const ew = P * tile + (P - 1) * gap;
  const W = E * ew + (E - 1) * egap;
  const H = roof + F * (tile + gap) + ground;
  const perEntrance = F * P;
  const outage = new Set((o.outages || []).map(x => x.entrance));
  const works = new Map((o.works || []).map(x => [x.entrance, x]));
  const heat = o.heat || null;
  const lit = o.connected || null;
  const uid = el.id || ('h' + Math.random().toString(36).slice(2, 7));
  const warm = ['#f8e3b0', '#f6d488', '#f3a712', '#f3a712', '#e2970a', '#1e4d3b'];
  let me = null;

  let s = `<svg viewBox="-3 -3 ${W + 6} ${H + 6}" role="img" aria-label="Фасад дома: ${E} подъездов, ${E * perEntrance} квартир" class="house-svg">`;
  s += `<defs><pattern id="hatch-${uid}" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v4" stroke="#8fa8bb" stroke-width="1.2"/></pattern></defs>`;
  for (let e = 0; e < E; e++) {
    const x0 = e * (ew + egap);
    const ent = e + 1;
    const sel = o.selected === ent;
    const isOut = outage.has(ent);
    s += `<g class="ent${sel ? ' is-sel' : ''}" data-ent="${ent}">`;
    if (sel) s += `<rect x="${x0 - 2.5}" y="${roof - 4}" width="${ew + 5}" height="${F * (tile + gap) + 4 + ground}" rx="3" fill="#fdf0d2" stroke="#f3a712" stroke-width="1.5"/>`;
    s += `<rect x="${x0}" y="0" width="${ew}" height="4" rx="1.5" fill="#1e4d3b"/>`;
    for (let f = 0; f < F; f++) {
      const floorNo = first + (F - 1 - f);
      for (let k = 0; k < P; k++) {
        const flat = (ent - 1) * perEntrance + (floorNo - first) * P + k + 1;
        const x = x0 + k * (tile + gap), y = roof + f * (tile + gap);
        let fill = '#dde5e0';
        if (heat) {
          const n = heat[flat] || 0;
          fill = n === 0 ? '#dde5e0' : n === 1 ? '#f6d488' : n === 2 ? '#f3a712' : '#c2361d';
        } else if (isOut) fill = lit && lit.has(flat) ? '#d9cfa8' : '#c4d3df';
        else if (lit && lit.has(flat)) fill = '#f4e0ad';
        if (o.myFlat === flat) { me = { x, y, flat }; continue; }
        s += `<rect x="${x}" y="${y}" width="${tile}" height="${tile}" rx="2" fill="${fill}"><title>Кв. ${flat}, этаж ${floorNo}</title></rect>`;
      }
    }
    if (isOut && !heat) s += `<rect x="${x0}" y="${roof}" width="${ew}" height="${F * (tile + gap) - gap}" fill="url(#hatch-${uid})" opacity="0.55" pointer-events="none"/>`;
    const gy = roof + F * (tile + gap);
    s += `<rect x="${x0}" y="${gy}" width="${ew}" height="${ground - 4}" rx="2" fill="${sel ? '#1e4d3b' : '#c9d4cd'}"/>`;
    s += `<path d="M${x0 + ew / 2 - 5} ${gy + ground - 4}v-6a5 5 0 0 1 10 0v6Z" fill="${sel ? '#f3a712' : '#f2f4ef'}"/>`;
    if (works.has(ent) && !heat) s += `<circle cx="${x0 + ew - 2}" cy="2" r="6.5" fill="#f3a712" stroke="#fff" stroke-width="2"/><path d="M${x0 + ew - 4.5} 2h5M${x0 + ew - 2} -0.5v5" stroke="#1f1604" stroke-width="1.6" stroke-linecap="round" transform="rotate(45 ${x0 + ew - 2} 2)"/>`;
    if (o.onSelect) s += `<rect x="${x0 - egap / 2}" y="0" width="${ew + egap}" height="${H}" fill="transparent" style="cursor:pointer" class="hit" data-ent="${ent}"/>`;
    s += `</g>`;
  }
  if (me) {
    const st = o.myStep == null ? 2 : o.myStep;
    const done = st >= 5;
    s += `<rect class="me-ring${done ? '' : ' live'}" x="${me.x - 2.5}" y="${me.y - 2.5}" width="${tile + 5}" height="${tile + 5}" rx="3.5" fill="none" stroke="#16221d" stroke-width="1.6"/>`;
    s += `<rect class="me" x="${me.x}" y="${me.y}" width="${tile}" height="${tile}" rx="2" fill="${warm[Math.min(st, 5)]}"><title>Ваша квартира ${me.flat}</title></rect>`;
  }
  s += `</svg>`;
  // номера подъездов — обычным текстом, чтобы читались на телефоне
  const pct = v => (v / (W + 6) * 100).toFixed(3) + '%';
  let nums = `<div class="ent-nums" style="display:grid;grid-template-columns:repeat(${E},1fr);column-gap:${pct(egap)};padding:0 ${pct(3)}" ${o.onSelect ? 'role="group" aria-label="Выбор подъезда"' : 'aria-hidden="true"'}>`;
  for (let e = 1; e <= E; e++) {
    const cls = `${o.selected === e ? 'on' : ''}${outage.has(e) && !heat ? ' cold' : ''}`;
    nums += o.onSelect ? `<button class="${cls}" data-ent="${e}" aria-pressed="${o.selected === e}" aria-label="Подъезд ${e}">${e}</button>` : `<span class="${cls}">${e}</span>`;
  }
  nums += `</div>`;
  let pin = '';
  if (me && o.pinLabel) {
    const cx = (me.x + tile / 2 + 3) / (W + 6) * 100, cy = (me.y + 3) / (H + 6) * 100;
    const side = cx > 60 ? 'r' : 'l';
    pin = `<span class="me-pin ${side}" style="${side === 'l' ? 'left' : 'right'}:${side === 'l' ? cx : 100 - cx}%;top:${cy}%">${o.pinLabel}</span>`;
  }
  el.innerHTML = `<div class="house-box" style="position:relative">${s}${pin}</div>${nums}`;
  if (o.onSelect) el.querySelectorAll('.hit').forEach(h => h.addEventListener('click', () => o.onSelect(+h.dataset.ent)));
};
window.flatInfo = function (flat, P = 5, F = 20, first = 2) {
  const per = P * F;
  const ent = Math.ceil(flat / per);
  const idx = (flat - 1) % per;
  return { entrance: ent, floor: first + Math.floor(idx / P) };
};
