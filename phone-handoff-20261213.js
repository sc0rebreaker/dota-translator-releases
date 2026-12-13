(() => {
  'use strict';
  // This app only runs on Windows. A phone or tablet visitor gets a way to send
  // the page to their own PC. Nothing is collected here and no email is asked for:
  // sharing uses the phone's own share menu. The #from-phone mark carries no ID.
  const LINK = 'https://dotatranslator.live/download.html#from-phone';
  const TEXT = {
    en: {title: 'On your phone?', body: 'This app needs a Windows PC. Send yourself the link and open it there.',
      share: 'Send the link', copy: 'Copy the link', copied: 'Link copied.', failed: 'Copy this address:'},
    ru: {title: 'Вы с телефона?', body: 'Приложению нужен компьютер с Windows. Отправьте ссылку себе и откройте её там.',
      share: 'Отправить ссылку', copy: 'Скопировать ссылку', copied: 'Ссылка скопирована.', failed: 'Скопируйте этот адрес:'},
    es: {title: '¿Estás en el móvil?', body: 'La app necesita un PC con Windows. Envíate el enlace y ábrelo allí.',
      share: 'Enviar el enlace', copy: 'Copiar el enlace', copied: 'Enlace copiado.', failed: 'Copia esta dirección:'},
    de: {title: 'Am Handy?', body: 'Die App braucht einen Windows-PC. Schick dir den Link und öffne ihn dort.',
      share: 'Link senden', copy: 'Link kopieren', copied: 'Link kopiert.', failed: 'Kopiere diese Adresse:'},
  };
  // This file runs while the page is still being read, right above the buttons, so the
  // box is there before the rest is drawn and nothing jumps. The listener loads later.
  const report = (action) => {
    const send = () => window.dispatchEvent(new CustomEvent('dt-phone-handoff', {detail: action}));
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', send, {once: true}); else send();
  };
  const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    navigator.userAgentData?.mobile === true ||
    // iPadOS calls itself a Mac. A Windows laptop with a touch screen is not matched.
    (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  if (!mobile) {
    if (location.hash === '#from-phone') report('opened_on_pc');
    return;
  }
  const cta = document.querySelector('.cta, main > .end') || document.currentScript?.closest?.('body') && document.currentScript;
  if (!cta) return;
  const t = TEXT[document.documentElement.lang] || TEXT.en;
  const box = document.createElement('div');
  box.className = 'phone-handoff';
  const add = (tag, text) => { const e = document.createElement(tag); e.textContent = text; box.append(e); return e; };
  add('strong', t.title);
  add('p', t.body);
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  const button = (text, run) => { const b = add('button', text); b.type = 'button'; b.className = 'btn'; b.addEventListener('click', run); };
  if (navigator.share) button(t.share, async () => {
    // Closing the share menu is not an error and is not counted.
    try { await navigator.share({title: document.title, url: LINK}); report('shared'); } catch {}
  });
  button(t.copy, async () => {
    try { await navigator.clipboard.writeText(LINK); status.textContent = t.copied; report('copied'); }
    catch { status.textContent = t.failed + ' ' + LINK; }
  });
  box.append(status);
  cta.before(box);
  report('shown');
})();
