// Polaroids hanging on a line: they swing a little when the mouse moves across them,
// then settle back, like a photo on a peg. A gentle nudge when they first scroll into view
// (so phones get it too). Skipped for people who ask for reduced motion.
export function initSway(els) {
  if (!els.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const items = [...els].map((el) => ({ el, a: 0, v: 0, lastX: null }));
  let raf = 0;

  const tick = () => {
    let moving = false;
    for (const it of items) {
      it.v += -it.a * 0.045;        // spring back to rest
      it.v *= 0.93;                 // air resistance
      it.a += it.v;
      if (Math.abs(it.a) < 0.02 && Math.abs(it.v) < 0.02) { it.a = 0; it.v = 0; }
      else moving = true;
      it.el.style.setProperty('--sway', `${it.a.toFixed(3)}deg`);
    }
    raf = moving ? requestAnimationFrame(tick) : 0;
  };
  const push = (it, dv) => {
    it.v = Math.max(-1.1, Math.min(1.1, it.v + dv));
    if (!raf) raf = requestAnimationFrame(tick);
  };

  for (const it of items) {
    it.el.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = it.el.getBoundingClientRect();
      it.lastX = e.clientX;
      // swing away from the side the mouse came in from
      push(it, e.clientX < r.left + r.width / 2 ? 0.5 : -0.5);
    });
    it.el.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || it.lastX === null) return;
      const dx = e.clientX - it.lastX; it.lastX = e.clientX;
      push(it, dx * 0.018);
    });
    it.el.addEventListener('pointerleave', () => { it.lastX = null; });
  }

  // first time the line scrolls into view: a small staggered sway
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      const it = items.find((x) => x.el === en.target);
      const i = items.indexOf(it);
      setTimeout(() => push(it, i % 2 ? -0.5 : 0.5), 120 + i * 110);
    });
  }, { threshold: 0.5 });
  items.forEach((it) => io.observe(it.el));
}

// Draw the rope across the whole screen with a gentle sag, and drop each polaroid
// so its peg sits right on the rope. Without JS the CSS fallback places them close enough.
export function hangLine(line) {
  const svg = line.querySelector('.line-up__rope');
  const path = svg?.querySelector('path');
  const lis = [...line.querySelectorAll('li')];
  if (!svg || !path || !lis.length) return;
  const y0 = 6;
  const layout = () => {
    const r = svg.getBoundingClientRect();
    const W = r.width, S = r.height - 12; // sag in px
    if (W < 10) return;
    svg.setAttribute('viewBox', `0 0 ${W} ${r.height}`);
    svg.setAttribute('preserveAspectRatio', 'none');
    path.setAttribute('d', `M0 ${y0} Q${W / 2} ${y0 + 2 * S} ${W} ${y0}`);
    lis.forEach((li) => {
      const b = li.getBoundingClientRect();
      const u = (b.left + b.width / 2 - r.left) / W;
      li.style.paddingTop = `${(y0 + 4 * S * u * (1 - u)).toFixed(1)}px`;
    });
  };
  layout();
  new ResizeObserver(layout).observe(line);
}
