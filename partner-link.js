(() => {
  'use strict';
  // A visitor who came through a creator's link has ?from=<name> in the address.
  // The name stays in the address only, also when going to another page here, until the
  // visitor agrees that this browser may remember it. It is the creator's name, never
  // anything about the visitor. sign-in.js sends it once, when a sign-in is confirmed.
  const KEY = 'dt_partner', DAYS = 90;
  const TEXT = {
    en: {came: ' sent you here.', ask: 'If you pay for the app later, they earn part of it. Your price stays the same. May this browser remember the name for 90 days, so that it counts for them?',
      yes: 'Yes, remember it', no: 'No', done: 'Saved. When you get the sign-in email, open its link in this browser.', more: 'Privacy details'},
    ru: {came: ': вы пришли по этой ссылке.', ask: 'Если вы потом оплатите приложение, автор ссылки получит часть этой суммы. Цена для вас не меняется. Можно ли этому браузеру запомнить имя на 90 дней, чтобы оплату засчитали автору?',
      yes: 'Да, запомнить', no: 'Нет', done: 'Сохранено. Когда придёт письмо для входа, откройте ссылку из него в этом браузере.', more: 'О конфиденциальности'},
    es: {came: ' te ha enviado aquí.', ask: 'Si más adelante pagas la app, recibe una parte. Tu precio no cambia. ¿Puede este navegador recordar el nombre durante 90 días para que cuente?',
      yes: 'Sí, recordarlo', no: 'No', done: 'Guardado. Cuando llegue el correo de acceso, abre su enlace en este navegador.', more: 'Privacidad'},
    de: {came: ' hat dich hergeschickt.', ask: 'Wenn du die App später bezahlst, bekommt der Kanal einen Teil davon. Dein Preis bleibt gleich. Darf dieser Browser den Namen 90 Tage lang speichern, damit es zählt?',
      yes: 'Ja, speichern', no: 'Nein', done: 'Gespeichert. Wenn die Anmelde-Mail kommt, öffne ihren Link in diesem Browser.', more: 'Datenschutz'},
  };
  const t = TEXT[document.documentElement.lang] || TEXT.en;
  const params = new URLSearchParams(location.search);
  const given = (params.get('from') || '').toLowerCase();
  const name = /^[a-z0-9][a-z0-9_]{2,24}$/.test(given) ? given : '';
  function saved() {
    try {
      const v = JSON.parse(localStorage.getItem(KEY));
      if (v && v.until > Date.now()) return v.name;
      localStorage.removeItem(KEY);
    } catch {}
    return '';
  }
  function carry(on) {
    for (const a of document.querySelectorAll('a[href]')) {
      const u = new URL(a.href, location.href);
      if (u.origin !== location.origin || !/(\/|\.html)$/.test(u.pathname) || u.pathname === location.pathname) continue;
      if (on) u.searchParams.set('from', name); else u.searchParams.delete('from');
      a.setAttribute('href', u.pathname + u.search + u.hash);
    }
  }
  const make = (tag, text, parent) => { const e = document.createElement(tag); e.textContent = text; parent.append(e); return e; };

  // The privacy page shows what is remembered and can forget it.
  const place = document.getElementById('partner-saved');
  if (place && saved()) {
    place.textContent = 'This browser remembers: ' + saved() + '. ';
    const b = make('button', 'Forget it', place);
    b.type = 'button';
    b.addEventListener('click', () => { localStorage.removeItem(KEY); place.textContent = 'Forgotten. This browser remembers nobody.'; });
  }
  if (!name) return;
  carry(true);
  if (saved() === name) return;

  const css = document.createElement('link');
  css.rel = 'stylesheet'; css.href = '/partner-link.css?v=1';
  document.head.append(css);
  const bar = document.createElement('section');
  bar.className = 'partner-link';
  bar.setAttribute('aria-label', name);
  const p = document.createElement('p');
  make('b', name, p); p.append(t.came + ' ' + t.ask + ' ');
  make('a', t.more, p).href = '/privacy.html#partner-links';
  const buttons = document.createElement('div');
  const yes = make('button', t.yes, buttons), no = make('button', t.no, buttons);
  yes.type = no.type = 'button';
  bar.append(p, buttons);
  yes.addEventListener('click', () => {
    try { localStorage.setItem(KEY, JSON.stringify({name, until: Date.now() + DAYS * 86400000})); } catch { bar.remove(); return; }
    p.textContent = t.done; p.setAttribute('role', 'status'); buttons.remove();
  });
  no.addEventListener('click', () => {
    bar.remove(); carry(false); params.delete('from');
    history.replaceState(null, '', location.pathname + (params.size ? '?' + params : '') + location.hash);
  });
  document.body.prepend(bar);
})();
