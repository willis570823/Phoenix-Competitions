/* ============================================================
   Phoenix Competitions — test page interactivity
   1) Live countdown chips (ticks down every second)
   2) Animate tickets-sold meters in on load
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initCountdowns();
  animateMeters();
  initScrollButtons();
  initComingSoonLinks();
  initDemoCtaButtons();
});

/* ---- Countdown chips ---------------------------------------
   Each chip needs data-countdown="<ISO timestamp>" and will be
   kept updated with a "Xd HH:MM:SS" / "HH:MM:SS" string. */
function initCountdowns() {
  const chips = document.querySelectorAll('[data-countdown]');
  if (!chips.length) return;

  const tick = () => {
    const now = Date.now();
    chips.forEach((chip) => {
      const target = new Date(chip.dataset.countdown).getTime();
      const diff = target - now;
      chip.textContent = diff > 0 ? formatCountdown(diff) : 'Draw closed';
    });
  };

  tick();
  setInterval(tick, 1000);
}

function formatCountdown(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (n) => String(n).padStart(2, '0');

  return days > 0
    ? `${days}d ${pad(hours)}:${pad(minutes)}:${pad(seconds)}`
    : `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

/* ---- Tickets-sold meters ------------------------------------
   Each fill bar needs data-value and data-max; width animates
   in from 0 shortly after load (matches the design system's
   "progress bars animate their fill width" motion rule). Fill
   auto-switches to ember above 85% to signal scarcity. */
function animateMeters() {
  const fills = document.querySelectorAll('.meter .fill[data-value]');
  requestAnimationFrame(() => {
    fills.forEach((fill) => {
      const value = Number(fill.dataset.value);
      const max = Number(fill.dataset.max);
      const pct = Math.min(100, Math.round((value / max) * 100));
      fill.style.width = pct + '%';
      fill.classList.toggle('scarce', pct >= 85);
    });
  });
}

/* ---- Header / hero CTA buttons -------------------------------
   Buttons with data-scroll-target="#id" smooth-scroll to that
   section instead of doing nothing (buttons aren't <a> tags so
   href anchors don't apply to them). */
function initScrollButtons() {
  document.querySelectorAll('[data-scroll-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.querySelector(btn.dataset.scrollTarget);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* ---- Footer links with no page behind them yet ---------------
   Rather than a dead "#" that silently jumps to the top, clicking
   these shows a toast explaining the page isn't built yet. */
function initComingSoonLinks() {
  document.querySelectorAll('a.js-coming-soon').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      showToast(`"${link.textContent.trim()}" page is coming soon.`);
    });
  });
}

/* ---- Per-draw "Enter now" buttons -----------------------------
   There's no checkout/entry flow behind these yet in this design
   preview, so clicking gives clear feedback instead of doing
   nothing. */
function initDemoCtaButtons() {
  document.querySelectorAll('.js-demo-cta').forEach((btn) => {
    btn.addEventListener('click', () => {
      const title = btn.closest('.card')?.querySelector('h3')?.textContent.trim();
      showToast(title ? `Ticket checkout for "${title}" isn't connected yet.` : `Ticket checkout isn't connected yet.`);
    });
  });
}

/* ---- Toast --------------------------------------------------- */
let toastTimer = null;
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}