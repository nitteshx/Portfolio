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
  const imagePlane = document.getElementById('hero-image-plane');
  const floatingLayer = document.getElementById('hero-floating-layer');

  if (!hero || !imagePlane || !floatingLayer) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktop = window.matchMedia('(min-width: 1025px)').matches;
  if (reducedMotion || !isDesktop) return;

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let animationFrame = null;
  let isActive = true;

  const lerp = (start, end, amount) => start + (end - start) * amount;

  function animate() {
    if (!isActive) {
      animationFrame = null;
      return;
    }

    currentX = lerp(currentX, targetX, 0.075);
    currentY = lerp(currentY, targetY, 0.075);

    const rotateY = currentX * 3;
    const rotateX = currentY * -2;
    const imageX = currentX * -13;
    const imageY = currentY * -10;

    imagePlane.style.transform = `translate3d(${imageX}px, ${imageY}px, 0) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.06)`;

    const foregroundX = currentX * 25;
    const foregroundY = currentY * 20;
    floatingLayer.style.transform = `translate3d(${foregroundX}px, ${foregroundY}px, 35px)`;

    const stillMoving = Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001;
    if (stillMoving) {
      animationFrame = requestAnimationFrame(animate);
    } else {
      animationFrame = null;
    }
  }

  function startAnimation() {
    if (!animationFrame && isActive) {
      animationFrame = requestAnimationFrame(animate);
    }
  }

  function handlePointerMove(event) {
    const bounds = hero.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;

    targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    targetX = Math.max(-1, Math.min(1, targetX));
    targetY = Math.max(-1, Math.min(1, targetY));
    startAnimation();
  }

  function handlePointerLeave() {
    targetX = 0;
    targetY = 0;
    startAnimation();
  }

  hero.addEventListener('pointermove', handlePointerMove, { passive: true });
  hero.addEventListener('pointerleave', handlePointerLeave, { passive: true });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      isActive = entry.isIntersecting;
      if (isActive) {
        if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
          startAnimation();
        }
      } else if (animationFrame) {
        cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
    }, { threshold: 0.01 });
    observer.observe(hero);
  }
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
   5. DAY-TO-NIGHT AMBIENT OVERLAYS SCRUB (.sky-tint-evening & .sky-tint-night)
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
   6. REAL-TIME WALL CLOCK (About Zone)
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
   7. ZONE PROPS SCROLL PARALLAX (y: ±40px scrub)
   =================================================================== */
function initZonePropsParallax() {
  const isMobile = window.innerWidth < 768;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isMobile || prefersReduced) return;

  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  const zoneProps = document.querySelectorAll('.zone-props');
  zoneProps.forEach((prop, i) => {
    const direction = i % 2 === 0 ? 35 : -35;
    const parentZone = prop.closest('.room-zone') || prop.parentElement;

    gsap.fromTo(prop,
      { y: -direction },
      {
        y: direction,
        ease: 'none',
        scrollTrigger: {
          trigger: parentZone,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2
        }
      }
    );
  });
}

/* ===================================================================
   8. SCROLL REVEALS (Batch Reveals & Header Reveals)
   =================================================================== */
function initScrollReveals() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  // Reveal Section Headers (badge, title, subtitle) - keep as they are
  const sections = document.querySelectorAll('.section, .hero-section');
  sections.forEach((sec) => {
    const headers = sec.querySelectorAll('.section-badge, .section-title, .section-subtitle');
    if (headers.length > 0) {
      gsap.from(headers, {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sec,
          start: 'top 85%',
          once: true
        },
        clearProps: 'transform,opacity'
      });
    }
  });

  // Reveal cards using ScrollTrigger.batch (do not animate an .action-tile and its parent .glass-card in the same tween)
  const allCards = Array.from(document.querySelectorAll('.glass-card, .stack-card, .action-tile')).filter((el) => {
    if (el.classList.contains('action-tile') && el.closest('.glass-card')) {
      return false;
    }
    return true;
  });

  if (allCards.length > 0) {
    gsap.set(allCards, { opacity: 0, y: 40 });
    ScrollTrigger.batch(allCards, {
      start: 'top 88%',
      once: true,
      onEnter: (batch) => gsap.to(batch, {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: 'power2.out',
        clearProps: 'transform,opacity'
      })
    });
  }
}

/* ===================================================================
   9. DEDICATED BOOK APPOINTMENT MODAL SYSTEM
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
   10. INTERACTIVE CLI TERMINAL (Instant & responsive)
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
   12. TOP PROGRESS BAR (LENIS SYNCED)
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

/* ===================================================================
   13. TOAST SYSTEM
   =================================================================== */
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i data-lucide="check-circle" style="color:#00f0ff; width:16px; height:16px;"></i> <span>${message}</span>`;
  container.appendChild(toast);

  if (window.lucide) window.lucide.createIcons();

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
