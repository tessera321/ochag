// Набор иконок «Очага»: один штрих 1.8, скруглённые концы. Использование: <svg class="icon"><use href="#i-home"/></svg>
(function () {
  const p = {
    home: '<path d="M3.5 10.5 12 3.5l8.5 7"/><path d="M5.5 9v11h13V9"/><path d="M10 20v-6h4v6"/>',
    list: '<rect x="4" y="3.5" width="16" height="17" rx="2.5"/><path d="M8 8.5h8M8 12h8M8 15.5h5"/>',
    megaphone: '<path d="M4 10v4a1 1 0 0 0 1 1h2l7 4V5L7 9H5a1 1 0 0 0-1 1Z"/><path d="M17.5 9a4 4 0 0 1 0 6"/><path d="M8 15.5 9 20h2.5l-1-4"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.8-3.8 3.9-6 7.5-6s6.7 2.2 7.5 6"/>',
    phone: '<path d="M5 3.5h3.2l1.6 4.2-2.1 1.4a11.5 11.5 0 0 0 7.2 7.2l1.4-2.1 4.2 1.6V19a1.5 1.5 0 0 1-1.5 1.5A16.5 16.5 0 0 1 3.5 5 1.5 1.5 0 0 1 5 3.5Z"/>',
    drop: '<path d="M12 3.5s6 6.2 6 10.5a6 6 0 0 1-12 0c0-4.3 6-10.5 6-10.5Z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/>',
    bolt: '<path d="M13 3 5.5 13.5h6L10.5 21 18.5 10h-6L13 3Z"/>',
    lift: '<rect x="4.5" y="3.5" width="15" height="17" rx="2"/><path d="M12 3.5v17"/><path d="m7 9.5 1.75-2 1.75 2M13.5 14.5l1.75 2 1.75-2"/>',
    door: '<path d="M6 20.5V4.5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v16"/><path d="M4 20.5h16"/><circle cx="14.5" cy="12.5" r="1"/>',
    broom: '<path d="M14.5 3.5 10.5 11"/><path d="M7.5 10.5 13.5 13.5 11 20.5c-2.8-.2-5.6-1.6-7.5-3.5l4-6.5Z"/><path d="M8 16.5l2-3.5"/>',
    heat: '<path d="M5 20.5h14"/><path d="M6.5 20.5V8.5M10 20.5V8.5M13.5 20.5V8.5M17 20.5V8.5"/><path d="M5 8.5h14"/><path d="M9 5c0-1 1-1.5 1-2.5M14 5c0-1 1-1.5 1-2.5"/>',
    dots: '<circle cx="6" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18" cy="12" r="1.3"/>',
    camera: '<path d="M4 8.5a1.5 1.5 0 0 1 1.5-1.5H8l1.5-2.5h5L16 7h2.5A1.5 1.5 0 0 1 20 8.5V18a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18Z"/><circle cx="12" cy="13" r="3.5"/>',
    right: '<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>',
    left: '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    car: '<path d="M4.5 16.5v-4l2-5h11l2 5v4"/><path d="M3.5 12.5h17v4h-17z"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/>',
    receipt: '<path d="M6 3.5h12v17l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4-2 1.4Z"/><path d="M9 8h6M9 11.5h6M9 15h3.5"/>',
    chat: '<path d="M4.5 5.5h15a1 1 0 0 1 1 1v9.5a1 1 0 0 1-1 1H10l-4.5 3.5V17h-1a1 1 0 0 1-1-1V6.5a1 1 0 0 1 1-1Z"/>',
    gauge: '<circle cx="12" cy="13" r="7.5"/><path d="m12 13 3.5-3.5"/><path d="M8 17.5h8"/>',
    doc: '<path d="M6.5 3.5h7l4 4v13h-11Z"/><path d="M13.5 3.5v4h4"/><path d="M9 12.5h6M9 16h6"/>',
    star: '<path d="m12 3.5 2.6 5.5 6 .7-4.5 4.1 1.2 5.9L12 16.8l-5.3 2.9 1.2-5.9-4.5-4.1 6-.7Z"/>',
    alert: '<path d="M12 4 2.8 19.5h18.4Z"/><path d="M12 10v4.5"/><circle cx="12" cy="17" r=".6"/>',
    x: '<path d="m6.5 6.5 11 11M17.5 6.5l-11 11"/>',
    bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15Z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    pin: '<path d="M12 20.5s6.5-5.6 6.5-10.5a6.5 6.5 0 0 0-13 0c0 4.9 6.5 10.5 6.5 10.5Z"/><circle cx="12" cy="10" r="2.3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    send: '<path d="M4 11.5 20 4l-6.5 16-2.5-6.5Z"/><path d="m11 13.5 3.5-3.5"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 8.5-8.5M16 7l2.5 2.5M13.5 9.5 15.5 11.5"/>',
    calendar: '<rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
    route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h7.5a3 3 0 0 0 0-6h-7a3 3 0 0 1 0-6H16"/>',
    wrench: '<path d="M14.5 4a5 5 0 0 0-5 6.6L4 16.1 7.9 20l5.5-5.5A5 5 0 0 0 20 9.5l-3 3-3-1-1-3 3-3a5 5 0 0 0-1.5-1.5Z"/>',
    tg: '<path d="M20.5 4.5 3.5 11l5.5 2 2 6 3-4 4.5 3.5Z"/><path d="m9 13 7.5-5.5"/>',
    shield: '<path d="M12 3.5 19 6v5.5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6Z"/><path d="m9 12 2 2 4-4"/>',
    trend: '<path d="M4 17.5 9.5 12l3.5 3.5L20 8.5"/><path d="M15 8.5h5v5"/>',
    users: '<circle cx="9" cy="8.5" r="3.5"/><path d="M3 19.5c.6-3.2 3-5 6-5s5.4 1.8 6 5"/><path d="M16 5.5a3.5 3.5 0 0 1 0 6.5M17.5 14.8c1.8.7 3.1 2.3 3.5 4.7"/>',
    building: '<path d="M5 20.5V4.5h14v16"/><path d="M3.5 20.5h17"/><path d="M8.5 8h2M13.5 8h2M8.5 11.5h2M13.5 11.5h2M8.5 15h2M13.5 15h2"/>',
    filter: '<path d="M4 5.5h16l-6 7.5v6l-4 1.5v-7.5Z"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    ext: '<path d="M13.5 4.5h6v6"/><path d="m19.5 4.5-8 8"/><path d="M17.5 13.5v5a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1h5"/>',
    mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>',
    cold: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="m9.5 4.5 2.5 2 2.5-2M9.5 19.5l2.5-2 2.5 2"/>',
    vote: '<rect x="4.5" y="10.5" width="15" height="10" rx="1.5"/><path d="M8 10.5 13.5 4l3 2.5-3.5 4"/><path d="M8 15.5h8"/>',
    gas: '<path d="M12 20.5c-3.6 0-5.8-2.4-5.8-5.4 0-3.3 2.6-4.8 3.4-8.1 1.1 1.4 1.5 2.7 1.4 4 1.6-1.6 2.6-4.1 2.4-7 3.5 2.4 5.4 6.3 5.4 10.4 0 3.4-2.4 6.1-6.8 6.1Z"/>'
  };
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.display = 'none';
  svg.innerHTML = Object.entries(p).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('') +
    // логотип: изразец с печным устьем и огнём
    `<symbol id="logo" viewBox="0 0 40 40">
      <rect x="1" y="1" width="38" height="38" rx="7" fill="#1e4d3b"/>
      <rect x="4" y="4" width="32" height="32" rx="4.5" fill="none" stroke="#3f7c64" stroke-width="1.2"/>
      <path d="M4.6 4.6l3.2 3.2M35.4 4.6l-3.2 3.2M4.6 35.4l3.2-3.2M35.4 35.4l-3.2-3.2" stroke="#3f7c64" stroke-width="1.2"/>
      <path d="M11 31V20a9 9 0 0 1 18 0v11Z" fill="#f2f4ef"/>
      <path d="M20 29.5c-3.4 0-5.2-2.2-5.2-4.7 0-2.6 2.1-3.8 2.8-6.3.9 1.2 1.2 2.2 1.1 3.3 1.3-1.3 2.2-3.4 2-5.8 2.9 2 4.5 5.2 4.5 8.6 0 2.7-1.8 4.9-5.2 4.9Z" fill="#f3a712"/>
      <path d="M20 29.5c-1.5 0-2.4-1-2.4-2.2 0-1.3 1-2 1.5-3.3.7.8 1 1.5 1 2.2.6-.5 1-1.2 1-2 1 .9 1.4 2 1.4 3.1 0 1.3-1 2.2-2.5 2.2Z" fill="#c2361d"/>
    </symbol>`;
  document.addEventListener('DOMContentLoaded', () => document.body.prepend(svg));
  if (document.body) document.body.prepend(svg);
})();
