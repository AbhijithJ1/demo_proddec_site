/* ═══════════════════════════════════════════
   PRODDEC — main.js
   All interactivity: cursor, navbar, menu,
   scroll spy, reveal animations, counters,
   hero swap, forum filter, search, keyboard
   ═══════════════════════════════════════════ */

/* ══════════════
   CUSTOM CURSOR
══════════════ */
const cDot  = document.getElementById('c-dot');
const cRing = document.getElementById('c-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cDot.style.left = mx + 'px';
  cDot.style.top  = my + 'px';
});

(function animRing() {
  rx += (mx - rx) * 0.11;
  ry += (my - ry) * 0.11;
  cRing.style.left = rx + 'px';
  cRing.style.top  = ry + 'px';
  requestAnimationFrame(animRing);
})();

document.querySelectorAll('a, button, input, [tabindex]').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('hov'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('hov'));
});

/* ══════════════
   NAVBAR SCROLL
══════════════ */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('sc', window.scrollY > 20);
}, { passive: true });

/* ══════════════
   HAMBURGER MENU
══════════════ */
const hbg = document.getElementById('hbg');
const mob = document.getElementById('mob');

hbg.addEventListener('click', () => {
  const isOpen = mob.classList.toggle('on');
  hbg.classList.toggle('on', isOpen);
  hbg.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

mob.querySelectorAll('.mob-a, .btn').forEach(el => {
  el.addEventListener('click', () => {
    mob.classList.remove('on');
    hbg.classList.remove('on');
    hbg.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
  });
});

// Close on outside click
document.addEventListener('click', e => {
  if (!navbar.contains(e.target) && !mob.contains(e.target)) {
    mob.classList.remove('on');
    hbg.classList.remove('on');
    document.body.style.overflow = '';
  }
});

/* ══════════════
   SCROLL SPY
══════════════ */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-a');

const spyObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('on'));
      const active = document.querySelector(`.nav-a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('on');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => spyObserver.observe(s));

/* ══════════════
   REVEAL ANIMATIONS
══════════════ */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('vis');
      revealObserver.unobserve(entry.target);
    }
  });
}, { rootMargin: '0px 0px -50px 0px', threshold: 0.04 });

document.querySelectorAll('.rev').forEach(el => revealObserver.observe(el));

/* ══════════════
   COUNTER ANIMATION
══════════════ */
let countersDone = false;

const counterObserver = new IntersectionObserver(entries => {
  if (!entries[0].isIntersecting || countersDone) return;
  countersDone = true;

  document.querySelectorAll('.sv[data-t]').forEach(el => {
    const target   = parseInt(el.dataset.t);
    const start    = performance.now();
    const duration = 1600;

    (function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 4); // ease out quart
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
    })(performance.now());
  });
}, { threshold: 0.6 });

const statsEl = document.querySelector('.stats');
if (statsEl) counterObserver.observe(statsEl);

/* ══════════════
   HERO WORD SWAP
══════════════ */
const swapWords = document.querySelectorAll('#swap .sw');
let currentWord = 0;

setInterval(() => {
  swapWords[currentWord].classList.remove('on');
  currentWord = (currentWord + 1) % swapWords.length;
  swapWords[currentWord].classList.add('on');
}, 2400);

/* ══════════════
   FORUM CATEGORY FILTER
══════════════ */
const filterBtns  = document.querySelectorAll('.ftag');
const threadRows  = document.querySelectorAll('#tList .t-row');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('on'));
    btn.classList.add('on');
    const filter = btn.dataset.f;
    threadRows.forEach(row => {
      row.style.display = (filter === 'all' || row.dataset.cat === filter) ? '' : 'none';
    });
  });
});

/* ══════════════
   THREAD SEARCH
══════════════ */
const threadSearch = document.getElementById('tSearch');

if (threadSearch) {
  threadSearch.addEventListener('input', () => {
    const query = threadSearch.value.toLowerCase().trim();
    threadRows.forEach(row => {
      row.style.display = row.textContent.toLowerCase().includes(query) ? '' : 'none';
    });
    // Reset category filter highlight when typing
    if (query) {
      filterBtns.forEach(b => b.classList.remove('on'));
      document.querySelector('.ftag[data-f="all"]')?.classList.add('on');
    }
  });
}

/* ══════════════
   MEMBER SEARCH
══════════════ */
const memberSearch = document.getElementById('mSearch');
const memberCards  = document.querySelectorAll('#mGrid .m-card');

if (memberSearch) {
  memberSearch.addEventListener('input', () => {
    const query = memberSearch.value.toLowerCase().trim();
    memberCards.forEach(card => {
      const name = (card.dataset.n || '').toLowerCase();
      card.style.display = (!query || name.includes(query)) ? '' : 'none';
    });
  });
}

/* ══════════════
   KEYBOARD SHORTCUTS
══════════════ */
document.addEventListener('keydown', e => {
  // ⌘K / Ctrl+K → focus thread search
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault();
    threadSearch?.focus();
    threadSearch?.select();
  }

  // Escape → clear search + close mobile menu
  if (e.key === 'Escape') {
    if (threadSearch) {
      threadSearch.value = '';
      threadRows.forEach(row => row.style.display = '');
    }
    mob.classList.remove('on');
    hbg.classList.remove('on');
    document.body.style.overflow = '';
  }
});

/* ══════════════
   SMOOTH ANCHOR SCROLL
══════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const id     = anchor.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      const offset = 70; // navbar height
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - offset,
        behavior: 'smooth'
      });
    }
  });
});

/* ══════════════
   CONSOLE SIGNATURE
══════════════ */
console.log('%cPRODDEC ⚡', 'font-size:2rem;font-weight:900;color:#ff4d00;font-family:monospace');
console.log('%cProduct Design & Development Centre · CEC · Est. 1995', 'color:#6b6660;font-family:monospace');
