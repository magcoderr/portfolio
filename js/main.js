/* =========================================================
   Mangesh Yadav — page interactions
   ========================================================= */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SITE = window.SITE || {};
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  /* ---------- links from config ---------- */
  $$('[data-link]').forEach(a => {
    const url = SITE[a.dataset.link];
    if (url) a.href = url;
  });
  if (SITE.photo) {
    $$('.flipcard__face').forEach(face => {
      const img = new Image(); img.className = 'flipcard__photo'; img.alt = ''; img.src = SITE.photo;
      const tint = $('.flipcard__tint', face);
      if (tint) face.insertBefore(img, tint); else face.appendChild(img);
    });
  }
  const yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- smooth scroll (Lenis) ---------- */
  let lenis = null;
  const touch = window.matchMedia('(hover: none)').matches;
  if (window.Lenis && !RM && !touch) {
    lenis = new window.Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  // One scroll helper for the whole site (menu links, terminal, buttons)
  window.siteScrollTo = (target, opts = {}) => {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) return;
    const offset = opts.offset != null ? opts.offset : (el.id === 'hero' ? 0 : -80);
    if (lenis) lenis.scrollTo(el, { offset, duration: 1.4 });
    else el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: opts.block || 'start' });
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute('href').length < 2) return;
    const el = document.querySelector(a.getAttribute('href'));
    if (!el) return;
    e.preventDefault();
    window.siteScrollTo(el);
  });

  /* ---------- intro loader ---------- */
  const loader = $('#loader');
  const reveal = () => document.body.classList.add('is-loaded');
  const loaderOn = loader && !RM && !document.documentElement.classList.contains('no-loader')
    && getComputedStyle(loader).display !== 'none';
  if (loaderOn) {
    if (lenis) lenis.stop();
    const cnt = $('#loaderCount'), bar = $('#loaderBar'), t0 = performance.now(), dur = 1500;
    (function tick(t) {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      cnt.textContent = String(Math.round(e * 100)).padStart(2, '0');
      bar.style.transform = `scaleX(${e})`;
      if (k < 1) return requestAnimationFrame(tick);
      setTimeout(() => {
        loader.classList.add('is-done');
        if (lenis) lenis.start();
        setTimeout(reveal, 250);
        try { sessionStorage.setItem('my-intro', '1'); } catch (err) {}
      }, 200);
    })(t0);
  } else {
    window.addEventListener('load', reveal);
    setTimeout(reveal, 900);
  }

  /* ---------- live Mumbai clock ---------- */
  const clocks = [$('#clock'), $('#clock2')].filter(Boolean);
  const fmt = new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' });
  const tickClock = () => { const s = `Mumbai ${fmt.format(new Date())} IST`; clocks.forEach(c => (c.textContent = s)); };
  tickClock(); setInterval(tickClock, 20000);

  /* ---------- section titles: wrap for masked reveal ---------- */
  $$('.shead__title').forEach(h => { h.innerHTML = `<span class="ttl">${h.innerHTML}</span>`; });

  /* ---------- custom cursor + magnetic buttons (mouse only) ---------- */
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (fine && !RM) {
    document.documentElement.classList.add('has-cursor');
    const cur = $('#cursor'), dot = $('.cursor__dot', cur), ring = $('.cursor__ring', cur), label = $('#cursorLabel');
    let mx = -100, my = -100, rx = -100, ry = -100;
    window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cur.classList.remove('is-hidden'); }, { passive: true });
    document.addEventListener('mouseleave', () => cur.classList.add('is-hidden'));
    (function loop() {
      rx += (mx - rx) * .18; ry += (my - ry) * .18;
      dot.style.transform = `translate3d(${mx}px,${my}px,0)`;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener('mouseover', e => {
      const t = e.target;
      const lab = t.closest('[data-cursor]');
      const txt = t.closest('input, textarea, .term__body');
      const hov = t.closest('a, button, .proj__head, .skill, .step, .cert');
      cur.classList.toggle('is-label', !!lab);
      label.textContent = lab ? lab.dataset.cursor : '';
      cur.classList.toggle('is-text', !lab && !!txt);
      cur.classList.toggle('is-hover', !lab && !txt && !!hov);
    });
    $$('[data-magnetic]').forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * .3, y = (e.clientY - r.top - r.height / 2) * .4;
        el.style.transform = `translate(${x}px,${y}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  /* ---------- menu ---------- */
  const menu = $('#menu'), toggle = $('#menuToggle');
  const setMenu = open => {
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  $$('#menuPanel a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', e => { if (!menu.contains(e.target)) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- theme ---------- */
  const themeBtn = $('#themeBtn');
  window.toggleTheme = function () {
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('my-theme', next); } catch (e) {}
    return next;
  };
  themeBtn.addEventListener('click', window.toggleTheme);

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  $$('[data-reveal]').forEach(el => io.observe(el));

  /* ---------- counters ---------- */
  const cio = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      cio.unobserve(en.target);
      const el = en.target, to = +el.dataset.count, suf = el.dataset.suffix || '', pre = el.dataset.prefix || '';
      if (RM) { el.textContent = pre + to + suf; return; }
      const t0 = performance.now(), dur = 1500;
      (function f(t) {
        const k = Math.min(1, (t - t0) / dur);
        el.textContent = pre + Math.round(to * (1 - Math.pow(1 - k, 3))) + suf;
        if (k < 1) requestAnimationFrame(f);
      })(t0);
    });
  }, { threshold: .6 });
  $$('[data-count]').forEach(el => cio.observe(el));

  /* ---------- manifesto words ---------- */
  const mText = $('#manifestoText'), mSec = $('#manifesto');
  const HL = ['automation.', 'LLMs,', 'APIs', 'data', 'own,', 'human.'];
  let words = [];
  if (mText) {
    mText.innerHTML = mText.textContent.trim().split(/\s+/)
      .map(w => `<span class="w${HL.includes(w) ? ' hl' : ''}">${w}</span>`).join(' ');
    words = $$('.w', mText);
  }

  /* ---------- flip card ---------- */
  const card = $('#flipCard'), inner = $('#flipInner');
  const heroSlot = $('#heroSlot'), aboutSlot = $('#aboutSlot'), aboutSec = $('#about');
  let H0 = null;   // hero slot rect at scroll 0 (viewport coords)
  function measure() {
    const r = heroSlot.getBoundingClientRect();
    H0 = { x: r.left, y: r.top + window.scrollY, w: r.width, h: r.height };
  }

  function frame() {
    const y = window.scrollY, vh = window.innerHeight;

    // progress bar
    const max = document.documentElement.scrollHeight - vh;
    $('#progress').style.transform = `scaleX(${max > 0 ? y / max : 0})`;

    // flip card: drift from hero slot to the About slot (when that slot is centred)
    const a = aboutSlot.getBoundingClientRect();
    if (H0 && a.width === 0) {
      // Phones hide the About slot: the card simply stays in the hero.
      const h = heroSlot.getBoundingClientRect();
      card.style.width = h.width + 'px'; card.style.height = h.height + 'px';
      card.style.transform = `translate3d(${h.left}px,${h.top}px,0)`;
      inner.style.transform = 'rotateZ(-4deg)';
    } else if (H0) {
      const aDocTop = a.top + y;
      // The card docks when the About section reaches the top (just under the menu),
      // the same place the "About" link scrolls to, so it never covers the heading.
      const secTop = aboutSec.getBoundingClientRect().top + y;
      const end = Math.max(1, secTop - 80);
      const ay = aDocTop - end;                      // slot position at that scroll
      const p = clamp(y / end, 0, 1), e = RM ? Math.round(p) : ease(p);
      let x, ty, w, h;
      if (p < 1) {
        const hy = H0.y - Math.min(y, 0);
        x = lerp(H0.x, a.left, e); ty = lerp(hy, ay, e);
        w = lerp(H0.w, a.width, e); h = lerp(H0.h, a.height, e);
      } else {
        x = a.left; ty = a.top; w = a.width; h = a.height;
      }
      card.style.width = w + 'px'; card.style.height = h + 'px';
      card.style.transform = `translate3d(${x}px,${ty}px,0)`;
      const lift = Math.sin(e * Math.PI) * 60;
      inner.style.transform = `translateZ(${lift}px) rotateY(${e * 180}deg) rotateZ(${lerp(-4, 0, e)}deg)`;
    }

    // manifesto highlight
    if (words.length) {
      const r = mSec.getBoundingClientRect();
      const k = clamp((-r.top + vh * .2) / (r.height - vh * .9), 0, 1);
      const n = Math.round(k * words.length);
      words.forEach((w, i) => w.classList.toggle('on', i < n));
    }
    ticking = false;
  }
  let ticking = false;
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  window.addEventListener('scroll', req, { passive: true });
  window.addEventListener('resize', () => { measure(); req(); });
  // fonts change the layout, so measure once they're in
  const init = () => { measure(); frame(); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(init);
  window.addEventListener('load', init);
  init();

  /* ---------- projects: accordion + filter ---------- */
  const projs = $$('.proj');
  $$('.proj__head').forEach(h => (h.dataset.cursor = 'View'));
  projs.forEach(p => {
    const head = $('.proj__head', p);
    head.addEventListener('click', () => {
      const was = p.classList.contains('open');
      projs.forEach(q => { q.classList.remove('open'); $('.proj__head', q).setAttribute('aria-expanded', 'false'); });
      if (!was) { p.classList.add('open'); head.setAttribute('aria-expanded', 'true'); }
      setTimeout(req, 650);
    });
  });
  if (projs[0]) { projs[0].classList.add('open'); $('.proj__head', projs[0]).setAttribute('aria-expanded', 'true'); }
  $$('.flt').forEach(b => b.addEventListener('click', () => {
    $$('.flt').forEach(x => x.classList.toggle('is-on', x === b));
    const f = b.dataset.f;
    projs.forEach(p => p.classList.toggle('is-hidden', f !== 'all' && !p.dataset.cat.split(' ').includes(f)));
    req();
  }));

  /* ---------- copy email ---------- */
  const copyBtn = $('#copyMail'), copyMsg = $('#copyMsg');
  copyBtn.addEventListener('click', async () => {
    const mail = copyBtn.dataset.mail;
    try { await navigator.clipboard.writeText(mail); copyMsg.textContent = 'Copied ✓'; }
    catch (e) { window.location.href = 'mailto:' + mail; }
    setTimeout(() => (copyMsg.textContent = 'Copy'), 1800);
  });

  /* ---------- contact form -> mailto ---------- */
  const cform = $('#cform');
  if (cform) cform.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const subject = `Portfolio enquiry from ${f.get('name')}`;
    const body = `${f.get('msg')}\n\n— ${f.get('name')} (${f.get('email')})`;
    window.location.href = `mailto:${SITE.email || copyBtn.dataset.mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();
