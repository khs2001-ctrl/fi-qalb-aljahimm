/**
 * في قلب الجحيم — Shared Navigation Component
 * Injects consistent nav into all pages
 */
(function () {
  const NAV_LINKS = [
    { href: 'index.html',  label: 'الرئيسية' },
    { href: 'story.html',  label: 'عالم الرواية' },
    { href: 'teaser.html', label: 'مقتطفات' },
    { href: 'author.html', label: 'الكاتبة' },
  ];
  const BUY = { href: 'buy.html', label: 'اشتري الآن' };

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  function isActive(href) {
    return currentPage === href || (currentPage === '' && href === 'index.html');
  }

  const logoSVG = `<svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
    <path d="M14 2L4 8V20L14 26L24 20V8L14 2Z" stroke="#c8841a" stroke-width="1.2"/>
    <path d="M14 8L8 11.5V17.5L14 21L20 17.5V11.5L14 8Z" fill="rgba(139,0,0,0.4)" stroke="#8b0000" stroke-width="0.8"/>
    <circle cx="14" cy="14" r="2" fill="#c8841a"/>
  </svg>`;

  const desktopLinks = NAV_LINKS.map(({ href, label }) =>
    `<li><a href="${href}" class="${isActive(href) ? 'active' : ''}">${label}</a></li>`
  ).join('');

  const mobileLinks = NAV_LINKS.map(({ href, label }) =>
    `<li><a href="${href}" class="${isActive(href) ? 'active' : ''}">${label}</a></li>`
  ).join('');

  const navHTML = `
    <div id="scroll-progress" aria-hidden="true"></div>
    <div class="cursor" aria-hidden="true"></div>
    <div class="cursor-follower" aria-hidden="true"></div>

    <nav class="mobile-menu" role="dialog" aria-modal="true" aria-label="القائمة الرئيسية">
      <button class="close-menu" aria-label="إغلاق القائمة">✕</button>
      <ul class="mobile-menu-links">
        ${mobileLinks}
        <li><a href="${BUY.href}" class="${isActive(BUY.href) ? 'active' : ''}">${BUY.label}</a></li>
      </ul>
    </nav>

    <header class="nav" role="banner">
      <a href="index.html" class="nav-logo" aria-label="في قلب الجحيم — الصفحة الرئيسية">
        ${logoSVG}
        في قلب الجحيم
      </a>
      <ul class="nav-links" role="list">
        ${desktopLinks}
        <li><a href="${BUY.href}" class="nav-cta${isActive(BUY.href) ? ' active' : ''}">${BUY.label}</a></li>
      </ul>
      <button class="hamburger" aria-label="فتح القائمة" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </header>
  `;

  // Insert at beginning of body
  document.body.insertAdjacentHTML('afterbegin', navHTML);

  // Activate navigation behaviors after DOM insertion
  document.addEventListener('DOMContentLoaded', initNav);
  // If DOMContentLoaded already fired (script is defer), run now
  if (document.readyState !== 'loading') initNav();

  function initNav() {
    // Scroll progress bar
    const progressBar = document.getElementById('scroll-progress');
    if (progressBar) {
      window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const total = document.documentElement.scrollHeight - window.innerHeight;
        progressBar.style.width = total > 0 ? (scrolled / total * 100) + '%' : '0%';
      }, { passive: true });
    }

    // Nav scroll behavior
    const nav = document.querySelector('.nav');
    if (nav) {
      window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 80);
      }, { passive: true });
    }

    // Mobile menu
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const closeBtn = document.querySelector('.close-menu');

    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', () => {
        mobileMenu.classList.add('open');
        hamburger.classList.add('open');
        hamburger.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
      });

      const closeMenu = () => {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      };

      if (closeBtn) closeBtn.addEventListener('click', closeMenu);
      mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

      // Close on backdrop click
      mobileMenu.addEventListener('click', e => {
        if (e.target === mobileMenu) closeMenu();
      });

      // Close on Escape
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
      });
    }

    // Custom cursor (desktop only)
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    if (cursor && follower && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let mouseX = 0, mouseY = 0, fx = 0, fy = 0;

      document.addEventListener('mousemove', e => {
        mouseX = e.clientX; mouseY = e.clientY;
        cursor.style.left = mouseX + 'px';
        cursor.style.top  = mouseY + 'px';
      }, { passive: true });

      (function animateFollower() {
        fx += (mouseX - fx) * 0.12;
        fy += (mouseY - fy) * 0.12;
        follower.style.left = fx + 'px';
        follower.style.top  = fy + 'px';
        requestAnimationFrame(animateFollower);
      })();

      document.querySelectorAll('a, button').forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
      });
    }
  }
})();
