{
  // The slider. A range input does the work, so it is draggable, tappable
  // and keyboard-operable without any of that being written here.
  const box = document.getElementById('compare');
  const range = box.querySelector('input');
  // Moving the handle only moves layers the browser has already drawn
  // (transforms), so the text is never painted again while it slides.
  // The "with" scene sits in a box that is shifted right by the handle's
  // position and shifted back by the same amount inside it.
  const reveal = box.querySelector('.reveal');
  const inner = reveal.firstElementChild;
  const handle = box.querySelector('.handle');
  let at = +range.value;
  const set = (v) => {
    at = +v;
    reveal.style.transform = 'translateX(' + at + '%)';
    inner.style.transform = 'translateX(' + (-at) + '%)';
    handle.style.transform = 'translateX(' + at + '%)';
  };
  // Many input events can come in one frame: apply only the last.
  let queued = false;
  range.addEventListener('input', () => {
    moved = true;
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; set(range.value); });
  });
  // The sway does not move the input itself (that costs a layout every
  // frame); it is put where the handle is just before somebody uses it.
  const sync = () => { if (!moved) range.value = at; };
  range.addEventListener('focus', sync);
  range.addEventListener('pointerdown', sync);
  range.addEventListener('keydown', sync);
  set(range.value);

  // A hero for each of the four players, different on every visit, and
  // the same one for a player on both sides of the handle.
  const HEROES = ['juggernaut', 'pudge', 'lina', 'crystal_maiden', 'axe', 'invoker', 'sniper', 'furion', 'centaur', 'lion', 'mirana', 'earthshaker', 'phantom_assassin', 'zuus', 'windrunner', 'tiny'];
  const picked = HEROES.map((h) => [Math.random(), h]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const byPlayer = {};
  for (const face of document.querySelectorAll('.face[data-player]')) {
    const p = face.dataset.player;
    byPlayer[p] = byPlayer[p] || picked.pop();
    const img = new Image();
    img.alt = '';
    img.onerror = () => img.remove();
    img.src = 'https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/' + byPlayer[p] + '.png';
    face.appendChild(img);
  }

  // Until somebody touches it, it keeps swaying to say that it moves (the
  // user, 2026-09-22: it used to stop after a few seconds).
  // It rests while it is scrolled out of view.
  let moved = false;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let t0 = 0, seen = true, running = false;
    const sway = (t) => {
      if (!t0) t0 = t;
      if (moved || !seen) { running = false; return; }
      const s = (t - t0) / 1000;
      set(34 + 30 * Math.sin(s * 0.9));
      requestAnimationFrame(sway);
    };
    const start = () => { if (!running && !moved && seen) { running = true; requestAnimationFrame(sway); } };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; start(); }).observe(box);
    }
    setTimeout(start, 900);
  }
}
