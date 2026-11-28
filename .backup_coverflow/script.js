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

  // 4. Hero image mouse parallax (separate inner layer; scroll owns outer plane)
  try {
    initHeroImageParallax();
  } catch (err) {
    console.warn('Hero image parallax error:', err);
  }

  // 4b. Scroll-controlled 3D story and section transitions
  try {
    initPortfolioScroll3D();
  } catch (err) {
    console.warn('Portfolio 3D scroll animation error:', err);
  }

  // 4c. Center Stage project layout and credential flashcards
  try {
    initCenterStageExperience();
  } catch (err) {
    console.warn('Center Stage initialization error:', err);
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

async function initCenterStageExperience() {
  const projectStage = document.getElementById('projects-stage');
  const credentialStage = document.getElementById('credential-stage');

  async function loadLayout(path) {
    try {
      const response = await fetch(path, { cache: 'no-cache' });
      if (!response.ok) throw new Error(`Could not load ${path}`);
      return await response.json();
    } catch (error) {
      console.warn(`Center Stage layout fallback for ${path}:`, error);
      return null;
    }
  }

  const [projectLayout, credentialLayout] = await Promise.all([
    loadLayout('assets/center-stage.json'),
    loadLayout('assets/center-stage-2.json')
  ]);

  if (projectStage) {
    const projectCards = [...projectStage.querySelectorAll('[data-stage-card]')];
    const devices = projectLayout?.shot?.devices || [];
    projectCards.forEach((card, index) => {
      const pick = Number(card.dataset.pick || index);
      const device = devices.find((item) => Number(item.pick) === pick) || devices[index] || {};
      const scrollPosition = Math.min(1, Math.max(0, Number(device.scroll) || 0));
      const centerOffset = scrollPosition - 0.5;
      card.style.setProperty('--stage-pick', String(pick));
      card.style.setProperty('--stage-scroll', String(scrollPosition));
      card.style.setProperty('--stage-rotate-y', `${(-centerOffset * 10).toFixed(2)}deg`);
      card.style.setProperty('--stage-z', `${((1 - Math.abs(centerOffset) * 2) * 18).toFixed(2)}px`);
      card.dataset.stageScroll = String(scrollPosition);
      card.dataset.stageLane = String(Number(device.lane) || 0);
      card.setAttribute('data-center-stage-ready', 'true');
    });
    if (projectLayout?.shot?.camera) {
      const camera = projectLayout.shot.camera;
      projectStage.style.setProperty('--stage-camera-rx', `${camera.rx || 0}deg`);
      projectStage.style.setProperty('--stage-camera-ry', `${camera.ry || 0}deg`);
      projectStage.style.transform = `perspective(1500px) rotateX(${(Number(camera.rx) || 0) * 0.08}deg) rotateY(${(Number(camera.ry) || 0) * 0.08}deg)`;
    }
  }

  if (!credentialStage) return;

  let credentials = [];
  try {
    const response = await fetch('assets/credentials.json', { cache: 'no-cache' });
    if (response.ok) {
      const payload = await response.json();
      credentials = Array.isArray(payload) ? payload : (payload.credentials || []);
    }
  } catch (error) {
    console.info('Credentials data is not available yet; showing the empty state.');
  }

  if (!Array.isArray(credentials) || credentials.length === 0) return;

  const emptyState = credentialStage.querySelector('.credential-empty-state');
  if (emptyState) emptyState.remove();

  const devices = credentialLayout?.shot?.devices || [];
  const fragment = document.createDocumentFragment();

  credentials.forEach((item, index) => {
    const layout = devices[index] || {};
    const title = escapeHtml(item.title || 'Certificate / Achievement');
    const issuer = escapeHtml(item.issuer || 'Issuer not specified');
    const date = escapeHtml(item.date || item.year || 'Date not specified');
    const description = escapeHtml(item.description || 'Add a short description in assets/credentials.json.');
    const credentialUrl = typeof item.url === 'string' && /^https:\/\//i.test(item.url) ? item.url : '';

    const card = document.createElement('article');
    card.className = 'credential-card';
    const lane = Number(layout.lane) || 0;
    card.dataset.lane = String(lane);
    card.dataset.pick = String(index);
    card.style.setProperty('--credential-lane', String(lane));
    card.style.setProperty('--credential-order', String(index));
    card.style.gridRow = String(lane + 1);
    card.style.gridColumn = String((index % 6) + 1);
    card.innerHTML = `
      <div class="credential-card-inner">
        <div class="credential-card-face credential-card-front">
          <span class="credential-card-kicker">${escapeHtml(item.type || 'CREDENTIAL')}</span>
          <span class="credential-card-seal" aria-hidden="true"><i data-lucide="award"></i></span>
          <h3>${title}</h3>
          <p>${issuer}</p>
          <span class="credential-card-date">${date}</span>
          <button type="button" class="credential-flip-btn" aria-pressed="false">View details <span aria-hidden="true">↗</span></button>
        </div>
        <div class="credential-card-face credential-card-back">
          <span class="credential-card-kicker">DETAILS</span>
          <h3>${title}</h3>
          <p>${description}</p>
          <div class="credential-card-back-actions">
            ${credentialUrl ? `<a href="${escapeHtml(credentialUrl)}" target="_blank" rel="noopener noreferrer">View credential ↗</a>` : '<span>Credential link not added</span>'}
            <button type="button" class="credential-flip-btn" aria-pressed="true">Back</button>
          </div>
        </div>
      </div>`;
    fragment.appendChild(card);
  });

  credentialStage.appendChild(fragment);

  // The cards are created asynchronously, so register their scroll-scrubbed
  // entrance after they exist (the static sections are initialized earlier).
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    credentialStage.querySelectorAll('.credential-card').forEach((card, index) => {
      gsap.fromTo(card,
        { y: 70, rotateX: -14, rotateY: index % 2 ? 9 : -9, scale: 0.94, opacity: 0, transformPerspective: 1200 },
        { y: 0, rotateX: 0, rotateY: 0, scale: 1, opacity: 1, ease: 'none',
          scrollTrigger: { trigger: card, start: 'top 94%', end: 'top 62%', scrub: 0.7, invalidateOnRefresh: true } }
      );
    });
  }

  credentialStage.addEventListener('click', (event) => {
    const button = event.target.closest('.credential-flip-btn');
    if (!button) return;
    const card = button.closest('.credential-card');
    if (!card) return;
    const flipped = card.classList.toggle('is-flipped');
    card.querySelectorAll('.credential-flip-btn').forEach((control) => {
      control.setAttribute('aria-pressed', String(flipped));
    });
  });

  if (window.lucide) window.lucide.createIcons();
  if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
}

function initPortfolioScroll3D() {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    const landing = document.getElementById("workspace-landing-screen");
    if (landing) {
      landing.style.opacity = "1";
      landing.style.transform = "none";
    }
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const hero = document.getElementById("hero");
  const heroPlane = document.getElementById("hero-image-plane");
  const heroContent = hero?.querySelector(".hero-content");
  const landingScreen = document.getElementById("workspace-landing-screen");

  // 1. HERO SECTION: 360-degree 3D circular rotation around its center
  if (hero && heroPlane && window.matchMedia("(min-width: 768px)").matches) {
    const heroTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "+=115%",
        scrub: 0.85,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    });

    heroTimeline
      .to(heroPlane, {
        rotateX: 10,
        rotateY: 180,
        rotateZ: 4,
        scale: 0.72,
        xPercent: 12,
        yPercent: -4,
        borderRadius: 24,
        ease: "none"
      }, 0.05)
      .to(heroPlane, {
        rotateX: 0,
        rotateY: 360,
        rotateZ: -6,
        scale: 0.32,
        xPercent: 44,
        yPercent: 46,
        opacity: 0.06,
        borderRadius: 36,
        ease: "none"
      }, 0.65);

    if (heroContent) {
      heroTimeline.to(heroContent, {
        y: -70,
        opacity: 0.1,
        scale: 0.96,
        ease: "none"
      }, 0.55);
    }
  }

  // 2. ABOUT SECTION: 3D depth and landing screen reveal
  const aboutSection = document.getElementById("about");
  if (aboutSection) {
    if (landingScreen) {
      gsap.fromTo(landingScreen,
        {
          y: 110,
          rotateX: -26,
          rotateY: 18,
          rotateZ: -4,
          scale: 0.7,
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
          ease: "none",
          scrollTrigger: {
            trigger: aboutSection,
            start: "top 78%",
            end: "top 26%",
            scrub: 0.8,
            invalidateOnRefresh: true
          }
        }
      );
    }

    const aboutMain = aboutSection.querySelector(".about-card-main");
    const aboutSide = aboutSection.querySelector(".about-card-side");
    if (aboutMain && aboutSide) {
      gsap.fromTo(aboutMain,
        { x: -45, y: 60, rotateY: -10, scale: 0.95, opacity: 0, transformPerspective: 1200 },
        { x: 0, y: 0, rotateY: 0, scale: 1, opacity: 1, ease: "none",
          scrollTrigger: { trigger: aboutSection, start: "top 76%", end: "top 36%", scrub: 0.7, invalidateOnRefresh: true } }
      );
      gsap.fromTo(aboutSide,
        { x: 45, y: 60, rotateY: 10, scale: 0.95, opacity: 0, transformPerspective: 1200 },
        { x: 0, y: 0, rotateY: 0, scale: 1, opacity: 1, ease: "none",
          scrollTrigger: { trigger: aboutSection, start: "top 74%", end: "top 34%", scrub: 0.7, invalidateOnRefresh: true } }
      );
    }
  }

  // 3. SKILLS SECTION: Staggered cards with 3D tilt
  const skillsSection = document.getElementById("skills");
  if (skillsSection) {
    const skillCards = skillsSection.querySelectorAll(".skill-card");
    skillCards.forEach((card, idx) => {
      const tiltDirection = idx % 2 === 0 ? -9 : 9;
      gsap.fromTo(card,
        {
          y: 75,
          rotateX: -15,
          rotateY: tiltDirection,
          scale: 0.93,
          opacity: 0,
          transformPerspective: 1200,
          transformOrigin: "50% 100%"
        },
        {
          y: 0,
          rotateX: 0,
          rotateY: 0,
          scale: 1,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top 92%",
            end: "top 58%",
            scrub: 0.65,
            invalidateOnRefresh: true
          }
        }
      );
    });
  }

  // 4. CLI / TERMINAL SECTION: Perspective and smooth floating entrance
  const terminalSection = document.getElementById("terminal");
  if (terminalSection) {
    const termShell = terminalSection.querySelector(".terminal-shell");
    if (termShell) {
      gsap.fromTo(termShell,
        {
          y: 90,
          rotateX: 18,
          scale: 0.93,
          opacity: 0,
          transformPerspective: 1400,
          transformOrigin: "50% 100%"
        },
        {
          y: 0,
          rotateX: 0,
          scale: 1,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: termShell,
            start: "top 90%",
            end: "top 55%",
            scrub: 0.7,
            invalidateOnRefresh: true
          }
        }
      );
    }
  }

  // 5. PROJECTS SECTION: Center Stage 3D depth animation
  const projectsSection = document.getElementById("projects");
  if (projectsSection) {
    const projectCards = projectsSection.querySelectorAll(".project-card");
    projectCards.forEach((card, idx) => {
      const depthY = (idx % 2 === 0 ? -1 : 1) * 6;
      gsap.fromTo(card,
        {
          y: 80,
          rotateX: -12,
          rotateY: depthY,
          scale: 0.94,
          opacity: 0,
          transformPerspective: 1200
        },
        {
          y: 0,
          rotateX: 0,
          rotateY: 0,
          scale: 1,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top 92%",
            end: "top 60%",
            scrub: 0.65,
            invalidateOnRefresh: true
          }
        }
      );
    });
  }

  // 6. STACK / ECOSYSTEM SECTION: Staggered 3D reveal
  const stackSection = document.getElementById("glossary");
  if (stackSection) {
    const stackCards = stackSection.querySelectorAll(".stack-card");
    stackCards.forEach((card, idx) => {
      gsap.fromTo(card,
        {
          y: 55,
          rotateX: -18,
          scale: 0.94,
          opacity: 0,
          transformPerspective: 1100,
          transformOrigin: "50% 100%"
        },
        {
          y: 0,
          rotateX: 0,
          scale: 1,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top 94%",
            end: "top 68%",
            scrub: 0.6,
            invalidateOnRefresh: true
          }
        }
      );
    });
  }

  // 7. CONTACT SECTION: Cinematic entrance animation
  const contactSection = document.getElementById("contact");
  if (contactSection) {
    const contactInfo = contactSection.querySelector(".contact-info-panel");
    const contactForm = contactSection.querySelector(".contact-form-panel");
    if (contactInfo && contactForm) {
      gsap.fromTo(contactInfo,
        { x: -50, y: 40, rotateY: 7, opacity: 0, transformPerspective: 1200 },
        { x: 0, y: 0, rotateY: 0, opacity: 1, ease: "none",
          scrollTrigger: { trigger: contactSection, start: "top 78%", end: "top 38%", scrub: 0.75, invalidateOnRefresh: true } }
      );
      gsap.fromTo(contactForm,
        { x: 50, y: 55, rotateY: -7, scale: 0.95, opacity: 0, transformPerspective: 1200 },
        { x: 0, y: 0, rotateY: 0, scale: 1, opacity: 1, ease: "none",
          scrollTrigger: { trigger: contactSection, start: "top 76%", end: "top 36%", scrub: 0.75, invalidateOnRefresh: true } }
      );
    }
  }

  // 8. SECTION HEADINGS & DECORATIVE PROPS
  const allSections = gsap.utils.toArray(".room-zone:not(#hero)");
  allSections.forEach((section, sIdx) => {
    const headings = section.querySelectorAll(".section-badge, .section-title, .section-subtitle");
    if (headings.length) {
      gsap.fromTo(headings,
        { y: 45, rotateX: -12, opacity: 0, transformPerspective: 1100, transformOrigin: "50% 100%" },
        { y: 0, rotateX: 0, opacity: 1, stagger: 0.05, ease: "none",
          scrollTrigger: { trigger: section, start: "top 86%", end: "top 46%", scrub: 0.7, invalidateOnRefresh: true } }
      );
    }

    const props = section.querySelector(".zone-props");
    if (props) {
      gsap.fromTo(props,
        { y: 65, rotateY: sIdx % 2 ? 8 : -8 },
        { y: -35, rotateY: 0, ease: "none",
          scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1 } }
      );
    }
  });

  window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
  setTimeout(() => ScrollTrigger.refresh(), 250);
}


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
  const sections = document.querySelectorAll('.section:not(.room-zone)');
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
    // Room-zone cards are handled by initPortfolioScroll3D to avoid competing transforms.
    if (el.closest('.room-zone')) return false;
    if (el.classList.contains('action-tile') && el.closest('.glass-card')) return false;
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
