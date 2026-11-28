/**
 * Modern High-Performance Apartment Room Scripts — Nitesh Kumar
 * - Lenis Smooth Scroll + GSAP ScrollTrigger
 * - Apartment Room-Zones (Day-to-Night Scrub, Parallax, Reveals)
 * - Real-time Wall Clock in About Zone
 * - Hero SVG Left-Monitor Code Typing (Loop & Reduced-Motion)
 * - Mouse Parallax with rAF lerp (0.08) on #dev-room
 * - IntersectionObserver pausing off-screen zones
 * - Interactive Booking Modal & Interactive CLI Terminal
 */

let lenis = null;

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons
  try {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  } catch (err) {
    console.warn('Lucide initialization error:', err);
  }

  // 2. Initialize Lenis Smooth Scroll & GSAP ScrollTrigger
  try {
    initLenisAndGSAP();
  } catch (err) {
    console.warn('Lenis/GSAP initialization error:', err);
  }

  // 3. Navigation & Anchor Scroll via Lenis
  try {
    initNavigation();
  } catch (err) {
    console.warn('Navigation initialization error:', err);
  }

  // 4. Premium 3D Hero Image Parallax
  try {
    initHeroImageParallax();
  } catch (err) {
    console.warn('Hero Parallax initialization error:', err);
  }
 
  // 4b. Scroll-driven 3D transitions across the full portfolio
  try {
    initPortfolioScroll3D();
  } catch (err) {
    console.warn('Portfolio 3D scroll animation error:', err);
  }

  // 5. Zone Observers (Off-screen Animation Pause)
  try {
    initZoneObservers();
  } catch (err) {
    console.warn('Zone Observers initialization error:', err);
  }

  // 6. Day-to-Night Ambient Overlay Scrub
  try {
    initDayToNightScrub();
  } catch (err) {
    console.warn('Day-to-Night scrub error:', err);
  }

  // 7. Real-time Wall Clock
  try {
    initWallClock();
  } catch (err) {
    console.warn('Wall Clock initialization error:', err);
  }

  // 8. Zone Props Scroll Parallax
  try {
    initZonePropsParallax();
  } catch (err) {
    console.warn('Zone Props Parallax error:', err);
  }

  // 9. Scroll Reveals (Batch Reveals & Headers)
  try {
    initScrollReveals();
  } catch (err) {
    console.warn('Scroll Reveals error:', err);
  }

  // 10. Dedicated Appointment Booking Modal
  try {
    initAppointmentBooking();
  } catch (err) {
    console.warn('Appointment Modal error:', err);
  }

  // 11. Interactive CLI Terminal
  try {
    initInteractiveTerminal();
  } catch (err) {
    console.warn('Terminal error:', err);
  }

  // 12. Contact Form Dispatcher
  try {
    initContactForm();
  } catch (err) {
    console.warn('Contact Form error:', err);
  }

  // 13. Top Progress Bar
  try {
    initScrollProgressBar();
  } catch (err) {
    console.warn('Progress Bar error:', err);
  }
});

/* ===================================================================
   1. LENIS SMOOTH SCROLL + GSAP SCROLLTRIGGER SETUP
   =================================================================== */
function initLenisAndGSAP() {
  // Register ScrollTrigger whenever both libraries exist (before Lenis branch)
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    window.addEventListener('load', () => ScrollTrigger.refresh());
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.1 });

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) {
        if (lenis) lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
  }
}

/* ===================================================================
   2. NAVIGATION & LENIS ANCHOR SCROLLING (85px Offset)
   =================================================================== */
function initNavigation() {
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinksContainer = document.getElementById('nav-links');
  const navItems = document.querySelectorAll('.nav-links .nav-item');

  // Mobile menu toggle
  if (mobileToggle && navLinksContainer) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navLinksContainer.classList.toggle('active');
      mobileToggle.innerHTML = isOpen
        ? '<i data-lucide="x"></i>'
        : '<i data-lucide="menu"></i>';
      if (window.lucide) window.lucide.createIcons();
    });

    document.addEventListener('click', (e) => {
      if (!navLinksContainer.contains(e.target) && !mobileToggle.contains(e.target)) {
        if (navLinksContainer.classList.contains('active')) {
          navLinksContainer.classList.remove('active');
          mobileToggle.innerHTML = '<i data-lucide="menu"></i>';
          if (window.lucide) window.lucide.createIcons();
        }
      }
    });
  }

  // Anchor Links via lenis.scrollTo (with 85px offset)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();

        // Close mobile drawer if active
        if (navLinksContainer && navLinksContainer.classList.contains('active')) {
          navLinksContainer.classList.remove('active');
          if (mobileToggle) {
            mobileToggle.innerHTML = '<i data-lucide="menu"></i>';
            if (window.lucide) window.lucide.createIcons();
          }
        }

        if (lenis) {
          lenis.scrollTo(targetEl, { offset: -85 });
        } else {
          const targetPos = targetEl.getBoundingClientRect().top + window.pageYOffset - 85;
          window.scrollTo({ top: targetPos, behavior: 'smooth' });
        }

        if (history.pushState) {
          history.pushState(null, null, targetId);
        }
      }
    });
  });

  // Active section indicator on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollPos = window.pageYOffset + 140;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navItems.forEach((item) => {
          item.classList.toggle('active', item.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { passive: true });
}

/* ===================================================================
   3. HERO DEVELOPER ROOM (Mouse Parallax & Left-Monitor Typing)
   =================================================================== */
/* =========================================================
   PREMIUM 3D HERO IMAGE PARALLAX
   Smooth mouse movement with depth layers
   ========================================================= */
function initHeroImageParallax() {
  const hero = document.querySelector('.hero-section');
  const visual = document.getElementById('hero-visual-wrapper');
  const imageInner = document.getElementById('hero-image-inner');

  if (!hero || !visual || !imageInner) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (reduceMotion || !finePointer) return;

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let frameId = 0;
  let isVisible = true;

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const lerp = (from, to, amount) => from + (to - from) * amount;

  function render() {
    frameId = 0;
    if (!isVisible) return;

    currentX = lerp(currentX, targetX, 0.075);
    currentY = lerp(currentY, targetY, 0.075);

    // Pointer movement is applied to the inner image only.
    // The outer plane remains free for the scroll-driven GSAP timeline.
    imageInner.style.transform =
      `translate3d(${currentX * -13}px, ${currentY * -10}px, 0) ` +
      `rotateX(${currentY * -1.1}deg) rotateY(${currentX * 1.45}deg) scale(1.045)`;

    visual.style.setProperty('--pointer-x', `${50 + currentX * 16}%`);
    visual.style.setProperty('--pointer-y', `${45 + currentY * 14}%`);

    if (
      Math.abs(targetX - currentX) > 0.001 ||
      Math.abs(targetY - currentY) > 0.001
    ) {
      frameId = requestAnimationFrame(render);
    }
  }

  function requestRender() {
    if (isVisible && !frameId) frameId = requestAnimationFrame(render);
  }

  function onPointerMove(event) {
    const rect = hero.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    targetX = clamp(((event.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1);
    targetY = clamp(((event.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1);
    requestRender();
  }

  function onPointerLeave() {
    targetX = 0;
    targetY = 0;
    requestRender();
  }

  hero.addEventListener('pointermove', onPointerMove, { passive: true });
  hero.addEventListener('pointerleave', onPointerLeave, { passive: true });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (!isVisible && frameId) {
        cancelAnimationFrame(frameId);
        frameId = 0;
      } else if (isVisible) {
        requestRender();
      }
    }, { threshold: 0.01 });
    observer.observe(hero);
  }

  requestRender();
}

/* =========================================================
   SCROLL-DRIVEN 3D STORY — HERO TO ALL PORTFOLIO SECTIONS
   - Hero image rotates and moves away as the user scrolls.
   - The same workspace "lands" inside a monitor in About.
   - All following sections/cards tilt into place on scroll.
   - Scrubbed timelines reverse naturally when scrolling upward.
   ========================================================= */
function initPortfolioScroll3D() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    // Keep the landing preview visible when animation libraries are unavailable.
    const landing = document.getElementById('workspace-landing-screen');
    if (landing) {
      landing.style.opacity = '1';
      landing.style.transform = 'none';
    }
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const hero = document.getElementById('hero');
  const heroPlane = document.getElementById('hero-image-plane');
  const heroContent = hero?.querySelector('.hero-content');
  const landingScreen = document.getElementById('workspace-landing-screen');

  // Desktop: pin the first screen briefly so the image can complete its 3D exit.
  // The animation is scrubbed, so scrolling upward rewinds it smoothly.
  if (hero && heroPlane && window.matchMedia('(min-width: 768px)').matches) {
    const heroTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: '+=105%',
        scrub: 0.85,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    });

    heroTimeline
      .to(heroPlane, {
        rotateX: -9,
        rotateY: 18,
        scale: 0.78,
        xPercent: 7,
        yPercent: 5,
        borderRadius: 28,
        ease: 'none'
      }, 0.05)
      .to(heroPlane, {
        rotateX: 16,
        rotateY: -27,
        scale: 0.34,
        xPercent: 42,
        yPercent: 52,
        opacity: 0.08,
        borderRadius: 34,
        ease: 'none'
      }, 0.68);

    if (heroContent) {
      heroTimeline.to(heroContent, {
        y: -65,
        opacity: 0.12,
        scale: 0.97,
        ease: 'none'
      }, 0.58);
    }
  }

  // The same room image appears to settle into a small monitor in the About section.
  if (landingScreen) {
    gsap.fromTo(landingScreen,
      {
        y: 105,
        rotateX: -24,
        rotateY: 17,
        rotateZ: -3,
        scale: 0.72,
        opacity: 0,
        transformPerspective: 1200
      },
      {
        y: 0,
        rotateX: 0,
        rotateY: 0,
        rotateZ: 0,
        scale: 1,
        opacity: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '#about',
          start: 'top 78%',
          end: 'top 28%',
          scrub: 0.8,
          invalidateOnRefresh: true
        }
      }
    );
  }

  // Apply the same restrained 3D "arrive and settle" motion to every section.
  const sections = gsap.utils.toArray('.room-zone:not(#hero)');
  sections.forEach((section, sectionIndex) => {
    const headings = section.querySelectorAll('.section-badge, .section-title, .section-subtitle');
    if (headings.length) {
      gsap.fromTo(headings,
        {
          y: 58,
          rotateX: -13,
          transformPerspective: 1100,
          transformOrigin: '50% 100%',
          opacity: 0
        },
        {
          y: 0,
          rotateX: 0,
          opacity: 1,
          stagger: 0.055,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 84%',
            end: 'top 43%',
            scrub: 0.7,
            invalidateOnRefresh: true
          }
        }
      );
    }

    const cards = section.querySelectorAll(
      '.glass-card, .project-card, .skill-card, .terminal-window, .glossary-card, .contact-card, .skill-category, .project-item'
    );

    cards.forEach((card, cardIndex) => {
      const direction = (sectionIndex + cardIndex) % 2 === 0 ? -1 : 1;
      gsap.fromTo(card,
        {
          y: 82,
          rotateX: -11,
          rotateY: direction * 5,
          scale: 0.965,
          opacity: 0,
          transformPerspective: 1200,
          transformOrigin: '50% 100%'
        },
        {
          y: 0,
          rotateX: 0,
          rotateY: 0,
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top 94%',
            end: 'top 62%',
            scrub: 0.65,
            invalidateOnRefresh: true
          }
        }
      );
    });

    // Section prop illustrations move at a slower depth speed for a layered room effect.
    const props = section.querySelector('.zone-props');
    if (props) {
      gsap.fromTo(props,
        { y: 65, rotateY: sectionIndex % 2 ? 8 : -8 },
        {
          y: -35,
          rotateY: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
          }
        }
      );
    }
  });

  // Refresh after fonts/images settle so scroll distances remain accurate.
  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  setTimeout(() => ScrollTrigger.refresh(), 250);
}

/* ===================================================================
   5. ZONE OBSERVERS (Off-screen Animation Pause)
   =================================================================== */
function initZoneObservers() {
  if (!('IntersectionObserver' in window)) return;

  const targets = document.querySelectorAll('.room-zone, #dev-room, .developer-room-container');
  if (targets.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('animations-paused');
      } else {
        entry.target.classList.add('animations-paused');
      }
    });
  }, { threshold: 0.05 });

  targets.forEach((el) => observer.observe(el));
}

/* ===================================================================
   6. DAY-TO-NIGHT AMBIENT OVERLAY SCRUB
   =================================================================== */
function initDayToNightScrub() {
  const isMobile = window.innerWidth < 768;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isMobile || prefersReduced) return;

  const evening = document.querySelector('.sky-tint-evening');
  const night = document.querySelector('.sky-tint-night');
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  // Scrub only opacity: evening 0.18 -> 0, night 0 -> 0.35 across the page
  if (evening) {
    gsap.fromTo(evening,
      { opacity: 0.18 },
      {
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true
        }
      }
    );
  }

  if (night) {
    gsap.fromTo(night,
      { opacity: 0 },
      {
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true
        }
      }
    );
  }
}

/* ===================================================================
   7. REAL-TIME WALL CLOCK
   =================================================================== */
function initWallClock() {
  const isMobile = window.innerWidth < 768;
  if (isMobile) return;

  const clockEl = document.getElementById('wall-clock');
  if (!clockEl) return;

  const hourHand = clockEl.querySelector('.hand-hour');
  const minHand = clockEl.querySelector('.hand-minute');
  const secHand = clockEl.querySelector('.hand-second');
  if (!hourHand || !minHand || !secHand) return;

  let isAboutVisible = false;

  function updateClock() {
    if (!isAboutVisible) return;
    const now = new Date();
    const s = now.getSeconds();
    const m = now.getMinutes();
    const h = now.getHours();

    const secDeg = s * 6;
    const minDeg = m * 6 + s * 0.1;
    const hrDeg = (h % 12) * 30 + m * 0.5;

    // Rotate only that inner group around (0,0)
    hourHand.setAttribute('transform', `rotate(${hrDeg.toFixed(1)})`);
    minHand.setAttribute('transform', `rotate(${minDeg.toFixed(1)})`);
    secHand.setAttribute('transform', `rotate(${secDeg.toFixed(1)})`);
  }

  const aboutZone = document.querySelector('section[data-zone="bookshelf"], #about');
  if ('IntersectionObserver' in window && aboutZone) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        isAboutVisible = e.isIntersecting;
        if (isAboutVisible) updateClock();
      });
    }, { threshold: 0.05 });
    obs.observe(aboutZone);
  } else {
    isAboutVisible = true;
  }

  updateClock();
  setInterval(updateClock, 1000);
}

/* ===================================================================
   8. COMPATIBILITY ALIASES (Handled in initPortfolioScroll3D)
   =================================================================== */
function initZonePropsParallax() {
  // Handled smoothly with bi-directional scrub inside initPortfolioScroll3D()
}
function initScrollReveals() {
  // Handled smoothly with bi-directional scrub inside initPortfolioScroll3D()
}

/* ===================================================================
   9. DEDICATED APPOINTMENT BOOKING MODAL
   =================================================================== */
function initAppointmentBooking() {
  const modal = document.getElementById('appointment-modal');
  const closeBtn = document.getElementById('close-modal-btn');
  const cancelBtn = document.getElementById('cancel-booking-btn');
  const triggers = document.querySelectorAll('.open-booking-trigger, #open-appointment-btn');
  const bookingForm = document.getElementById('booking-form');
  const dateInput = document.getElementById('book-date');

  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  function openModal() {
    if (!modal) return;
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lenis) lenis.stop();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lenis) lenis.start();
  }

  triggers.forEach((btn) => btn.addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
  }));

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      closeModal();
    }
  });

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('book-name').value;
      const email = document.getElementById('book-email').value;
      const date = document.getElementById('book-date').value;
      const time = document.getElementById('book-time').value;
      const topic = document.getElementById('book-topic').value;
      const note = document.getElementById('book-note').value;

      const subject = encodeURIComponent(`[Appointment Request] ${topic} - ${name}`);
      const body = encodeURIComponent(
        `Hi Nitesh,\n\nI would like to schedule an appointment with you.\n\n` +
        `• Name: ${name}\n` +
        `• Email: ${email}\n` +
        `• Requested Date: ${date}\n` +
        `• Time Slot: ${time}\n` +
        `• Topic: ${topic}\n` +
        `• Note: ${note || 'None'}\n\n` +
        `Looking forward to connecting!`
      );

      closeModal();
      showToast(`Appointment details prepared! Opening email client...`, 'success');

      setTimeout(() => {
        window.location.href = `mailto:niteshh.kumar@icloud.com?subject=${subject}&body=${body}`;
      }, 400);
    });
  }
}

/* ===================================================================
   10. INTERACTIVE CLI TERMINAL
   =================================================================== */
function initInteractiveTerminal() {
  const input = document.getElementById('terminal-input');
  const output = document.getElementById('terminal-output');
  const submitBtn = document.getElementById('terminal-submit-btn');
  const clearBtn = document.getElementById('btn-clear-term');
  const quickChips = document.querySelectorAll('.chip-btn');

  if (!input || !output) return;

  const commands = {
    help: () => `
<span class="text-accent">Available Commands:</span><br>
  • <strong class="text-white">whoami</strong>       : Print Nitesh Kumar summary<br>
  • <strong class="text-white">book</strong>         : Open Book Appointment window<br>
  • <strong class="text-white">skills</strong>       : View technical stacks &amp; languages<br>
  • <strong class="text-white">projects</strong>     : List current featured projects<br>
  • <strong class="text-white">git status</strong>   : Check portfolio repository status<br>
  • <strong class="text-white">contact</strong>      : Direct connection &amp; email details<br>
  • <strong class="text-white">about</strong>        : NST Pune academic profile<br>
  • <strong class="text-white">clear</strong>        : Clear terminal output screen
`,
    book: () => {
      const openBtn = document.getElementById('open-appointment-btn');
      if (openBtn) openBtn.click();
      return `<span style="color:#34d399;">✓ Opening Appointment Scheduler modal...</span>`;
    },
    whoami: () => `
Nitesh Kumar — 1st Year B.Tech CSE (AI &amp; ML) student at NST Pune.<br>
Passion: Clean Python architecture, terminal tooling, and AI systems.
`,
    about: () => `
Student at Newton School of Technology (NST Pune), Batch of 2026.<br>
Learning: Data structures, Python OOP, Git workflows, and deep learning foundations.
`,
    skills: () => `
<span class="text-accent">=== CORE SKILLS ===</span><br>
1. Python 3.x   : OOP, NumPy, Pandas, Data Structures<br>
2. Terminal/CLI : Zsh, Bash Scripting, Linux POSIX tools, Neovim<br>
3. Git &amp; GitHub : Branching, PRs, Git actions, CI/CD<br>
4. AI &amp; ML      : Foundations in linear algebra, basic neural nets
`,
    projects: () => `
<span class="text-accent">=== FEATURED PROJECTS ===</span><br>
1. Number Guesser AI     - Probabilistic heuristic guessing script<br>
2. Dotfiles Automation   - Zsh, Neovim &amp; tmux bootstrap setup<br>
3. Weather CLI Utility   - Python REST client with Rich output<br>
4. Modern Portfolio Site - Vanilla HTML, CSS &amp; JS (High performance)
`,
    'git status': () => `
On branch <span class="text-accent">main</span><br>
Your branch is up to date with 'origin/main'.<br>
nothing to commit, working tree clean.
`,
    contact: () => `
• Email   : <a href="mailto:niteshh.kumar@icloud.com" class="text-accent">niteshh.kumar@icloud.com</a><br>
• LinkedIn: <a href="https://www.linkedin.com/in/nitesh-kumar-nst/" target="_blank" class="text-accent">linkedin.com/in/nitesh-kumar-nst</a><br>
• GitHub  : <a href="https://github.com/nitteshx" target="_blank" class="text-accent">github.com/nitteshx</a>
`
  };

  function executeCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    const row = document.createElement('div');
    row.className = 'term-line';
    row.innerHTML = `<span class="term-prompt">nitesh@nst:~$</span> <span class="term-cmd">${escapeHtml(raw)}</span>`;
    output.appendChild(row);

    if (cmd === 'clear') {
      output.innerHTML = '';
    } else if (commands[cmd]) {
      const res = document.createElement('div');
      res.className = 'term-output';
      res.innerHTML = typeof commands[cmd] === 'function' ? commands[cmd]() : commands[cmd];
      output.appendChild(res);
    } else {
      const err = document.createElement('div');
      err.className = 'term-output';
      err.innerHTML = `<span style="color:#f87171;">zsh: command not found: ${escapeHtml(raw)}. Type <strong class="text-accent">help</strong>.</span>`;
      output.appendChild(err);
    }

    output.scrollTop = output.scrollHeight;
    input.value = '';
  }

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') executeCommand(input.value);
  });

  submitBtn.addEventListener('click', () => {
    executeCommand(input.value);
    input.focus();
  });

  clearBtn.addEventListener('click', () => {
    output.innerHTML = '';
  });

  quickChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const cmd = chip.getAttribute('data-cmd');
      if (cmd) {
        input.value = cmd;
        executeCommand(cmd);
      }
    });
  });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.innerText = text;
  return div.innerHTML;
}

/* ===================================================================
   11. CONTACT FORM DISPATCHER
   =================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const subject = document.getElementById('contact-subject').value || 'Portfolio Inquiry';
    const msg = document.getElementById('contact-msg').value;

    const mailSubject = encodeURIComponent(`[Portfolio] ${subject} - ${name}`);
    const body = encodeURIComponent(`Hi Nitesh,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`);

    showToast('Opening email client...', 'success');
    setTimeout(() => {
      window.location.href = `mailto:niteshh.kumar@icloud.com?subject=${mailSubject}&body=${body}`;
    }, 400);
  });
}

/* ===================================================================
   12. TOP SCROLL PROGRESS BAR
   =================================================================== */
function initScrollProgressBar() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  function updateBar(scroll, max) {
    if (max > 0) {
      const p = Math.min(100, Math.max(0, (scroll / max) * 100));
      bar.style.width = `${p}%`;
    }
  }

  if (lenis) {
    lenis.on('scroll', (e) => {
      updateBar(e.scroll, e.limit);
    });
  } else {
    window.addEventListener('scroll', () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      updateBar(window.pageYOffset, total);
    }, { passive: true });
  }
}
