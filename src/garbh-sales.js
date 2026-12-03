// Garbh Reiki ebook sales page (garbh-reiki.html), v4 (2026-12-03): a plain, readable page.
// No scroll animation and no smooth-scroll engine: the hierarchy does the guiding.
// What runs here: buy links, the nav backdrop, the mobile buy bar, and "tap a page to read it".
// Font: Satoshi, loaded from Fontshare in garbh-reiki.html.
import './garbh-sales.css';
import './demo-contact.js';
import { wireBuyButtons, fillSupportEmail } from './garbh-config.js';

wireBuyButtons();
fillSupportEmail();

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* Nav gains a solid backdrop once the page moves. */
const nav = $('[data-nav]');
if (nav) {
  const onScroll = () => nav.classList.toggle('is-scrolled', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* Mobile buy bar: shown except while the hero, the buy section, the questions (they have their own button) or the footer is on screen. */
const bar = $('[data-bar]');
if (bar) {
  const covering = new Set();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? covering.add(e.target) : covering.delete(e.target)));
    const on = covering.size === 0;
    bar.classList.toggle('is-on', on);
    bar.setAttribute('aria-hidden', String(!on));
    $('a', bar).tabIndex = on ? 0 : -1;
  });
  ['.hero', '[data-buy]', '#questions', '.foot'].forEach((s) => { const el = $(s); if (el) io.observe(el); });
}

/* Tap a page of the book to read it full size (native dialog: Esc and the backdrop close it). */
const dlg = $('[data-page-dlg]');
if (dlg) {
  const img = $('[data-page-img]', dlg);
  $$('[data-page]').forEach((btn) => btn.addEventListener('click', () => {
    const thumb = $('img', btn);
    img.src = thumb.currentSrc.replace('-s.webp', '-l.webp'); // the large page sits beside its thumbnail
    img.alt = thumb.alt;
    dlg.showModal();
  }));
  $('[data-page-close]', dlg).addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
}

/* A link to a closed question (data-open="id") opens it first. */
$$('[data-open]').forEach((a) => a.addEventListener('click', (e) => {
  const d = document.getElementById(a.dataset.open);
  if (!d) return;
  e.preventDefault();
  d.open = true;
  d.scrollIntoView({ block: 'start' }); // html's smooth scroll and 80px scroll-padding apply
  history.replaceState(null, '', `#${d.id}`);
}));
