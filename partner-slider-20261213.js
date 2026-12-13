{
  // The slider. A range input does the work, so it is draggable, tappable
  // and keyboard-operable without any of that being written here.
  const box = document.getElementById('compare');
  const range = box.querySelector('input');
  const set = (v) => box.style.setProperty('--at', v + '%');
  range.addEventListener('input', () => { moved = true; set(range.value); });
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
  let moved = false;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let t0 = 0;
    const sway = (t) => {
      if (!t0) t0 = t;
      if (moved) return;
      const s = (t - t0) / 1000;
      const v = 14 + 12 * Math.sin(s * 0.7); // further left than on the home page, so the English stays readable
      range.value = v; set(v);
      requestAnimationFrame(sway);
    };
    setTimeout(() => requestAnimationFrame(sway), 900);
  }
}
