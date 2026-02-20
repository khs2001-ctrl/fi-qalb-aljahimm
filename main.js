/**
 * في قلب الجحيم — Main JavaScript v4
 * Powered by GSAP + ScrollTrigger
 * Fixed: class mismatches, dead code, performance, mobile
 */

// Wait for GSAP to be available, then initialize
document.addEventListener('DOMContentLoaded', init);

function init() {
  // Register GSAP plugins
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    initWithGSAP();
  } else {
    // Fallback: IntersectionObserver if GSAP fails to load
    initFallback();
  }

  // Common initializations (no GSAP dependency)
  initCinematicSection();
  initQuotesRotator();
  initBookTilt();
  initHeroParticles();
  initMeterBars();
  initTensionBars();
}

/* ══════════════════════════════════════════════
   GSAP-POWERED ANIMATIONS
══════════════════════════════════════════════ */
function initWithGSAP() {
  // ── Tagline Words (scroll-triggered) ──
  const taglineWords = document.querySelectorAll('.tagline-word');
  if (taglineWords.length) {
    taglineWords.forEach((word, i) => {
      gsap.to(word, {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: i * 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: word,
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      });
    });
  }

  // ── Tagline Subtitle ──
  const taglineSub = document.querySelector('.tagline-sub');
  if (taglineSub) {
    gsap.to(taglineSub, {
      opacity: 1, y: 0, duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: taglineSub,
        start: 'top 85%',
        toggleActions: 'play none none none',
      }
    });
  }

  // ── Generic Reveal ──
  document.querySelectorAll('.reveal').forEach((el, i) => {
    const delay = parseFloat(el.dataset.delay) || 0;
    gsap.to(el, {
      opacity: 1, y: 0,
      duration: 0.85,
      delay,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      }
    });
  });

  // ── Feature Cards (staggered) ──
  const cards = document.querySelectorAll('.feature-card');
  if (cards.length) {
    gsap.to(cards, {
      opacity: 1, y: 0,
      duration: 0.8,
      stagger: 0.08,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: cards[0].parentElement,
        start: 'top 80%',
        toggleActions: 'play none none none',
      }
    });
  }

  // ── Clue Items ──
  document.querySelectorAll('.clue-item').forEach(el => {
    const isLeft = el.classList.contains('from-left');
    gsap.to(el, {
      opacity: 1, x: 0,
      duration: 0.9,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      }
    });
  });

  // ── Atmospheric Words ──
  const atmWords = document.querySelectorAll('.atm-word');
  if (atmWords.length) {
    gsap.to(atmWords, {
      opacity: 1, y: 0,
      duration: 0.7,
      stagger: 0.06,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: atmWords[0].parentElement,
        start: 'top 85%',
        toggleActions: 'play none none none',
      }
    });
  }

  // ── ATM Label ──
  const atmLabel = document.querySelector('.atm-label');
  if (atmLabel) {
    gsap.to(atmLabel, {
      opacity: 1, y: 0, duration: 0.9, ease: 'power2.out',
      scrollTrigger: {
        trigger: atmLabel,
        start: 'top 88%',
        toggleActions: 'play none none none',
      }
    });
  }

  // ── Location Items ──
  document.querySelectorAll('.location-item').forEach((el, i) => {
    gsap.to(el, {
      opacity: 1, y: 0,
      duration: 0.7,
      delay: i * 0.12,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      }
    });
  });

  // ── Excerpt Cards ──
  document.querySelectorAll('.excerpt-card').forEach(el => {
    gsap.to(el, {
      opacity: 1, y: 0, duration: 0.9, ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      }
    });
  });

  // ── Teaser Timeline Items ──
  document.querySelectorAll('.teaser-tl-item').forEach((el, i) => {
    gsap.to(el, {
      opacity: 1, x: 0,
      duration: 0.75,
      delay: i * 0.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none none',
      }
    });
  });

  // ── Hero BG subtle parallax ──
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    gsap.to(heroBg, {
      yPercent: 15,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }
    });
  }

  // ── Passion Items ──
  document.querySelectorAll('.passion-item').forEach((el, i) => {
    gsap.to(el, {
      opacity: 1, y: 0, duration: 0.7, delay: i * 0.1, ease: 'power2.out',
      scrollTrigger: {
        trigger: el, start: 'top 88%',
        toggleActions: 'play none none none',
      }
    });
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
  });
}

/* ══════════════════════════════════════════════
   FALLBACK (no GSAP)
══════════════════════════════════════════════ */
function initFallback() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.style.transition = `all 0.85s cubic-bezier(0.16,1,0.3,1) ${el.dataset.delay ? el.dataset.delay + 's' : '0s'}`;
        el.classList.add('visible');
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal, .tagline-word, .tagline-sub, .feature-card, .clue-item, .atm-word, .atm-label, .excerpt-card, .teaser-tl-item, .location-item').forEach(el => {
    observer.observe(el);
  });

  // Stagger feature cards
  document.querySelectorAll('.feature-card').forEach((card, i) => {
    card.dataset.delay = (i * 0.08).toString();
  });
}

/* ══════════════════════════════════════════════
   CINEMATIC SCROLL SECTION
   Uses scroll-driven logic + auto-rotate when idle
══════════════════════════════════════════════ */
function initCinematicSection() {
  const outer = document.getElementById('cinematic-outer');
  if (!outer) return;

  const bgs     = outer.querySelectorAll('.cinematic-bg');
  const slides  = outer.querySelectorAll('.cinematic-slide');
  const dots    = outer.querySelectorAll('.cdot');
  const counter = document.getElementById('cinematic-counter');
  const progressBar = document.getElementById('cinematic-progress');
  const total   = bgs.length;
  let cur = 0, autoTimer = null, lastScrollIdx = -1;

  function goTo(i) {
    i = Math.max(0, Math.min(i, total - 1));
    if (i === cur) return;
    bgs[cur].classList.remove('active');
    slides[cur].classList.remove('active');
    dots[cur].classList.remove('active');
    cur = i;
    bgs[cur].classList.add('active');
    slides[cur].classList.add('active');
    dots[cur].classList.add('active');
    if (counter) counter.textContent = String(cur + 1).padStart(2, '0') + ' / ' + String(total).padStart(2, '0');
    if (progressBar) progressBar.style.width = ((cur + 1) / total * 100) + '%';
  }

  // Initialize first
  bgs[0].classList.add('active');
  slides[0].classList.add('active');
  dots[0].classList.add('active');
  if (counter) counter.textContent = '01 / 0' + total;
  if (progressBar) progressBar.style.width = (1 / total * 100) + '%';

  // Scroll-driven
  window.addEventListener('scroll', () => {
    const rect = outer.getBoundingClientRect();
    const scrolled = -rect.top;
    if (scrolled < 0 || scrolled > outer.offsetHeight) return;
    const prog = scrolled / (outer.offsetHeight - window.innerHeight);
    const idx = Math.min(Math.floor(prog * total), total - 1);
    if (idx !== lastScrollIdx && idx >= 0) {
      lastScrollIdx = idx;
      goTo(idx);
    }
  }, { passive: true });

  // Auto-rotate when in view but not scroll-driven
  function startAuto() {
    if (autoTimer) return;
    autoTimer = setInterval(() => {
      const r = outer.getBoundingClientRect();
      const scrollDriven = r.top < 0 && r.bottom > window.innerHeight;
      if (!scrollDriven) goTo((cur + 1) % total);
    }, 3200);
  }
  function stopAuto() { clearInterval(autoTimer); autoTimer = null; }

  // Dot clicks
  dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); }));

  // IntersectionObserver to start/stop auto
  new IntersectionObserver(entries => {
    entries[0].isIntersecting ? startAuto() : stopAuto();
  }, { threshold: 0.25 }).observe(outer);
}

/* ══════════════════════════════════════════════
   QUOTES ROTATOR
══════════════════════════════════════════════ */
function initQuotesRotator() {
  const rotator = document.getElementById('quotes-rotator');
  if (!rotator) return;
  const items = rotator.querySelectorAll('.quote-item');
  const dotsEl = document.getElementById('quotes-dots');
  const dots = dotsEl ? dotsEl.querySelectorAll('.cdot') : [];
  if (!items.length) return;
  let current = 0;

  function show(i) {
    items[current].classList.remove('active');
    if (dots[current]) dots[current].classList.remove('active');
    current = i;
    items[current].classList.add('active');
    if (dots[current]) dots[current].classList.add('active');
  }

  dots.forEach((d, i) => d.addEventListener('click', () => show(i)));
  setInterval(() => show((current + 1) % items.length), 4500);
}

/* ══════════════════════════════════════════════
   BOOK 3D TILT
══════════════════════════════════════════════ */
function initBookTilt() {
  // Works for both .book-cover-3d (index) and .bk-3d
  const covers = document.querySelectorAll('.book-cover-3d, .buy-book-img');
  covers.forEach(cover => {
    if (cover.tagName === 'IMG') return; // skip buy page floating image
    const wrap = cover.parentElement;
    if (!wrap) return;

    wrap.addEventListener('mousemove', e => {
      const r = wrap.getBoundingClientRect();
      const xp = (e.clientX - r.left) / r.width  - 0.5;
      const yp = (e.clientY - r.top)  / r.height - 0.5;
      cover.style.transform = `rotateY(${xp * 22}deg) rotateX(${-yp * 16}deg)`;
    });
    wrap.addEventListener('mouseleave', () => {
      cover.style.transform = 'rotateY(-8deg) rotateX(3deg)';
    });
  });
}

/* ══════════════════════════════════════════════
   HERO PARTICLES (Canvas) — with IntersectionObserver pause
══════════════════════════════════════════════ */
function initHeroParticles() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:5;opacity:0.5;';
  hero.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let particles = [], animId = null, isVisible = false;

  function resize() {
    canvas.width = hero.offsetWidth;
    canvas.height = hero.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = canvas.height + 10;
      this.vx = (Math.random() - 0.5) * 0.5;
      this.vy = -(Math.random() * 1.4 + 0.4);
      this.life = 1;
      this.decay = Math.random() * 0.005 + 0.002;
      this.size = Math.random() * 1.8 + 0.4;
      this.color = Math.random() > 0.5 ? '200,132,26' : '139,0,0';
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.life -= this.decay;
      this.vx += (Math.random() - 0.5) * 0.04;
      if (this.life <= 0) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color},${this.life * 0.4})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 55; i++) {
    const p = new Particle();
    p.y = Math.random() * canvas.height;
    p.life = Math.random();
    particles.push(p);
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    if (isVisible) animId = requestAnimationFrame(animate);
  }

  // Pause when out of view
  new IntersectionObserver(entries => {
    isVisible = entries[0].isIntersecting;
    if (isVisible && !animId) {
      animId = requestAnimationFrame(animate);
    } else if (!isVisible) {
      cancelAnimationFrame(animId);
      animId = null;
    }
  }, { threshold: 0 }).observe(hero);

  // Start
  isVisible = true;
  animate();
}

/* ══════════════════════════════════════════════
   MYSTERY METERS (story.html) — scroll-triggered
   Fixed: no longer fires on page load
══════════════════════════════════════════════ */
function initMeterBars() {
  const bars = document.querySelectorAll('.meter-bar');
  if (!bars.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const targetW = bar.dataset.width || '80%';
        // Slight delay so user sees the animation
        setTimeout(() => { bar.style.width = targetW; }, 300);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach(bar => observer.observe(bar));
}

/* ══════════════════════════════════════════════
   TENSION BARS (teaser.html) — scroll-triggered
   Fixed: same issue as mystery meters
══════════════════════════════════════════════ */
function initTensionBars() {
  const bars = document.querySelectorAll('.tension-bar');
  if (!bars.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const targetW = bar.dataset.width || '80%';
        setTimeout(() => { bar.style.width = targetW; }, 300);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach(bar => observer.observe(bar));
}

/* ══════════════════════════════════════════════
   SIGNATURE CANVAS (minimal, only if present)
══════════════════════════════════════════════ */
(function () {
  const canvas = document.getElementById('sig-canvas');
  const wrap   = document.getElementById('sig-wrap');
  if (!canvas || !wrap) return;

  const ctx = canvas.getContext('2d');
  function resize() { canvas.width = wrap.offsetWidth; canvas.height = wrap.offsetHeight; }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const fogs = Array.from({ length: 14 }, () => ({
    x: Math.random() * (canvas.width || 1200),
    y: (canvas.height || 300) * (0.2 + Math.random() * 0.8),
    r: 70 + Math.random() * 130,
    dx: (0.15 + Math.random() * 0.3) * (Math.random() < 0.5 ? 1 : -1),
    dy: -0.05 - Math.random() * 0.08,
    a:  0.025 + Math.random() * 0.04,
    t:  Math.random() * Math.PI * 2,
  }));

  function Ember() {
    this.reset = () => {
      this.x = (canvas.width || 800) * (0.3 + Math.random() * 0.4);
      this.y = (canvas.height || 300) + 5;
      this.vx = (Math.random() - 0.5) * 1.4;
      this.vy = -(1.8 + Math.random() * 2.6);
      this.a = 0.85 + Math.random() * 0.15;
      this.s = 1 + Math.random() * 2;
      this.life = Math.floor(Math.random() * 120);
      this.max = 90 + Math.floor(Math.random() * 90);
      this.hue = Math.random() < 0.6 ? 12 : 38;
    };
    this.reset();
    this.update = () => {
      this.x += this.vx + Math.sin(this.life * 0.05) * 0.22;
      this.y += this.vy; this.vy *= 0.993;
      this.life++;
      this.a = (1 - this.life / this.max) * 0.85;
      if (this.life >= this.max || this.y < -10) this.reset();
    };
    this.draw = (c) => {
      c.save(); c.globalAlpha = this.a;
      const g = c.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.s * 2.5);
      g.addColorStop(0, `hsl(${this.hue},100%,75%)`);
      g.addColorStop(1, `hsla(${this.hue},80%,35%,0)`);
      c.fillStyle = g;
      c.beginPath(); c.arc(this.x, this.y, this.s * 2.5, 0, Math.PI * 2); c.fill();
      c.restore();
    };
  }
  const embers = Array.from({ length: 40 }, () => new Ember());

  let fr = 0, isVisible = false, animId = null;

  function tick() {
    fr++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    fogs.forEach(p => {
      p.t += 0.012; p.x += p.dx; p.y += p.dy + Math.sin(p.t) * 0.1;
      if (p.x > canvas.width + p.r)  p.x = -p.r;
      if (p.x < -p.r) p.x = canvas.width + p.r;
      if (p.y < -p.r) p.y = canvas.height + p.r;
      const alpha = p.a * (0.7 + 0.3 * Math.sin(p.t));
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
      g.addColorStop(0, `rgba(139,0,0,${alpha})`);
      g.addColorStop(0.5, `rgba(70,0,0,${alpha * 0.25})`);
      g.addColorStop(1, 'rgba(5,3,5,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    });

    embers.forEach(e => { e.update(); e.draw(ctx); });
    if (isVisible) animId = requestAnimationFrame(tick);
  }

  new IntersectionObserver(entries => {
    isVisible = entries[0].isIntersecting;
    if (isVisible && !animId) animId = requestAnimationFrame(tick);
    else if (!isVisible) { cancelAnimationFrame(animId); animId = null; }
  }, { threshold: 0 }).observe(wrap);
})();
