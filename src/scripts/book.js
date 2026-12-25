// The fit-check book. Wide screens: a two-page spread, leaves turn in 3D around the spine.
// Narrow screens: one page at a time. Click the cover to open; arrows, buttons, clicking a page,
// swiping or the arrow keys turn pages. Only the faces in view are reachable by keyboard and screen readers.
export function initBook(book) {
  const body = book.querySelector('[data-book-body]');
  const leaves = [...book.querySelectorAll('.leaf')];
  const faces = [...book.querySelectorAll('[data-face]')].sort((a, b) => +a.dataset.face - +b.dataset.face);
  const nav = book.querySelector('[data-book-nav]');
  const count = book.querySelector('[data-book-count]');
  const prevBtn = book.querySelector('[data-book-prev]');
  const nextBtn = book.querySelector('[data-book-next]');
  const closeBtn = book.querySelector('[data-book-close]');
  const narrow = window.matchMedia('(max-width: 760px)');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const L = leaves.length;           // leaves; spreads when open = L
  const lastFace = faces.length - 1; // index of the last page (single-page mode)

  let turned = 0;  // wide: how many leaves are turned (0 = closed)
  let page = 0;    // narrow: which face shows (0 = cover)
  book.classList.add('is-js');
  nav.hidden = false;

  const isOpen = () => (narrow.matches ? page > 0 : turned > 0);

  function render(dir = 0) {
    const single = narrow.matches;
    book.classList.toggle('is-single', single);
    book.classList.toggle('is-open', isOpen());
    if (single) {
      faces.forEach((f, i) => {
        const on = i === page;
        f.classList.toggle('is-current', on);
        f.classList.toggle('turn-in-next', on && dir > 0);
        f.classList.toggle('turn-in-prev', on && dir < 0);
      });
    } else {
      leaves.forEach((l, i) => {
        const t = i < turned;
        l.classList.toggle('is-turned', t);
        // unturned leaves: first on top; turned leaves: last turned on top
        l.style.zIndex = t ? String(i + 1) : String(L - i + L);
      });
    }
    // what is visible
    const visible = new Set();
    if (single) visible.add(page);
    else if (turned === 0) visible.add(0);
    else { visible.add(2 * turned - 1); visible.add(Math.min(2 * turned, lastFace)); }
    faces.forEach((f, i) => {
      const v = visible.has(i);
      if (v) f.removeAttribute('inert'); else f.setAttribute('inert', '');
      f.setAttribute('aria-hidden', v ? 'false' : 'true');
    });
    // nav
    const spread = single ? page : turned;
    const total = single ? lastFace : L;
    count.textContent = isOpen() ? `${spread} / ${total}` : '';
    nav.classList.toggle('is-open', isOpen());
    prevBtn.disabled = !isOpen();
    nextBtn.disabled = isOpen() && spread >= total;
    nextBtn.setAttribute('aria-label', isOpen() ? 'Next page' : 'Open the book');
    closeBtn.hidden = !isOpen();
    // a button that just got disabled would drop keyboard focus; hand it to a neighbour
    if (document.activeElement === nextBtn && nextBtn.disabled) (isOpen() ? prevBtn : book.querySelector('[data-book-open]')).focus({ preventScroll: true });
    if (document.activeElement === prevBtn && prevBtn.disabled) book.querySelector('[data-book-open]').focus({ preventScroll: true });
  }

  function go(d) {
    if (narrow.matches) {
      const p = Math.max(0, Math.min(lastFace, page + d));
      if (p === page) return;
      page = p;
    } else {
      const t = Math.max(0, Math.min(L, turned + d));
      if (t === turned) return;
      turned = t;
    }
    render(d);
  }
  const open = () => { if (!isOpen()) go(1); };
  const close = () => {
    if (narrow.matches) page = 0; else turned = 0;
    render(-1);
    book.querySelector('[data-book-open]').focus({ preventScroll: true });
  };

  book.querySelector('[data-book-open]').addEventListener('click', (e) => { e.stopPropagation(); open(); });
  prevBtn.addEventListener('click', () => go(-1));
  nextBtn.addEventListener('click', () => (isOpen() ? go(1) : open()));
  closeBtn.addEventListener('click', close);

  // click a page: left half goes back, right half goes forward (not on links)
  body.addEventListener('click', (e) => {
    if (!isOpen() || e.target.closest('a, button')) return;
    const r = body.getBoundingClientRect();
    go(e.clientX < r.left + r.width / 2 ? -1 : 1);
  });

  // keyboard, when focus is inside the book
  book.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); isOpen() ? go(1) : open(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    else if (e.key === 'Escape' && isOpen()) { e.preventDefault(); close(); }
  });

  // swipe
  let sx = null, sy = null;
  body.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  body.addEventListener('touchend', (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    sx = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { isOpen() ? go(dx < 0 ? 1 : -1) : dx < 0 && open(); }
  });

  // keep the place when switching between one and two pages
  narrow.addEventListener('change', () => {
    if (narrow.matches) page = turned === 0 ? 0 : 2 * turned - 1;
    else turned = page === 0 ? 0 : Math.ceil(page / 2);
    render();
  });
  if (reduce) book.classList.add('is-still');
  render();
}
