// Full-screen pop-up that plays the intro video (YouTube, privacy-enhanced embed).
// The player is only created when the pop-up opens and is removed on close, so nothing loads until asked.
let modal, player, lastFocus;

function setup() {
  if (modal) return true;
  modal = document.querySelector('[data-video-modal]');
  if (!modal) return false;
  // Fixed overlays must sit directly in <body> so no transformed parent traps them
  if (modal.parentElement !== document.body) document.body.appendChild(modal);
  player = modal.querySelector('[data-video-player]');
  modal.querySelectorAll('[data-video-close]').forEach((b) => b.addEventListener('click', closeVideo));
  // Capture phase, so Esc closes the video and not the desk tour underneath
  document.addEventListener('keydown', (e) => {
    if (!isVideoOpen()) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); closeVideo(); }
  }, true);
  // Keep keyboard focus inside the pop-up while it is open
  document.addEventListener('focusin', (e) => {
    if (isVideoOpen() && !modal.contains(e.target)) modal.querySelector('.vmodal__close').focus();
  });
  return true;
}

export const isVideoOpen = () => !!modal && !modal.hidden;

export function openVideo() {
  if (!setup() || isVideoOpen()) return;
  const id = modal.dataset.videoId;
  lastFocus = document.activeElement;
  const frame = document.createElement('iframe');
  frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&playsinline=1`;
  frame.title = "Mikka's intro video";
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.allowFullscreen = true;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  player.replaceChildren(frame);
  modal.hidden = false;
  document.documentElement.classList.add('video-open');
  requestAnimationFrame(() => modal.classList.add('is-open'));
  modal.querySelector('.vmodal__close').focus({ preventScroll: true });
}

export function closeVideo() {
  if (!isVideoOpen()) return;
  modal.classList.remove('is-open');
  modal.hidden = true;
  player.replaceChildren(); // stops playback
  document.documentElement.classList.remove('video-open');
  lastFocus?.focus?.({ preventScroll: true });
}

export function bindVideoButtons(root = document) {
  if (!setup()) return;
  root.querySelectorAll('[data-video-open]').forEach((b) => {
    if (b.dataset.videoBound) return;
    b.dataset.videoBound = '1';
    b.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); openVideo(); });
  });
}
