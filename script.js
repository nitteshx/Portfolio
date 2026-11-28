/**
 * Modern High-Performance Apartment Room Scripts — Nitesh Kumar
 * - Lenis Smooth Scroll ({ lerp: 0.1, smoothWheel: true }) + GSAP ScrollTrigger
 * - Lightweight Hero Parallax (No pin, scrub: true)
 * - Center Stage Experience with hover-only depth variables
 * - High-Performance ScrollTrigger.batch reveals (once: true, 60fps)
 * - Real-time Wall Clock in About Zone
 * - Interactive Booking Modal & Interactive CLI Terminal
 * - Zero window-scroll thrashing (IntersectionObserver & rAF)
 */

let lenis = null;

document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialize Lucide Icons
  try {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  } catch (err) {
    console.warn("Lucide initialization error:", err);
  }

  // 2. Initialize Lenis Smooth Scroll & GSAP ScrollTrigger
  try {
    initLenisAndGSAP();
  } catch (err) {
    console.warn("Lenis/GSAP initialization error:", err);
  }

  // 3. Navigation & Anchor Scroll via Lenis
  try {
    initNavigation();
  } catch (err) {
    console.warn("Navigation initialization error:", err);
  }

  // 4. Lightweight Hero Parallax (No pin, hardware-accelerated transform)
  try {
    initHeroParallax();
  } catch (err) {
    console.warn("Hero parallax error:", err);
  }

  // 5. Center Stage project layout and credential flashcards
  try {
    initCenterStageExperience();
  } catch (err) {
    console.warn("Center Stage initialization error:", err);
  }

  // 6. Scroll Reveals (Batch Reveals & Headers, 60fps once: true)
  try {
    initScrollReveals();
  } catch (err) {
    console.warn("Scroll Reveals error:", err);
  }

  // 7. Zone Observers (Off-screen Animation Pause)
  try {
    initZoneObservers();
  } catch (err) {
    console.warn("Zone Observers initialization error:", err);
  }

  // 8. Real-time Wall Clock
  try {
    initWallClock();
  } catch (err) {
    console.warn("Wall Clock initialization error:", err);
  }

  // 9. Dedicated Appointment Booking Modal
  try {
    initAppointmentBooking();
  } catch (err) {
    console.warn("Appointment Modal error:", err);
  }

  // 10. Interactive CLI Terminal
  try {
    initInteractiveTerminal();
  } catch (err) {
    console.warn("Terminal error:", err);
  }

  // 11. Contact Form Dispatcher
  try {
    initContactForm();
  } catch (err) {
    console.warn("Contact Form error:", err);
  }

  // 12. Top Progress Bar
  try {
    initScrollProgressBar();
  } catch (err) {
    console.warn("Progress Bar error:", err);
  }
});

/* ===================================================================
   1. LENIS SMOOTH SCROLL + GSAP SCROLLTRIGGER SETUP
   =================================================================== */
function initLenisAndGSAP() {
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
  }

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  if (typeof Lenis !== "undefined") {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });

    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
      lenis.on("scroll", ScrollTrigger.update);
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
  const mobileToggle = document.getElementById("mobile-toggle");
  const navLinksContainer = document.getElementById("nav-links");
  const navItems = document.querySelectorAll(".nav-links .nav-item");

  // Mobile menu toggle
  if (mobileToggle && navLinksContainer) {
    mobileToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = navLinksContainer.classList.toggle("active");
      mobileToggle.innerHTML = isOpen
        ? '<i data-lucide="x"></i>'
        : '<i data-lucide="menu"></i>';
      if (window.lucide) window.lucide.createIcons();
    });

    document.addEventListener("click", (e) => {
      if (!navLinksContainer.contains(e.target) && !mobileToggle.contains(e.target)) {
        if (navLinksContainer.classList.contains("active")) {
          navLinksContainer.classList.remove("active");
          mobileToggle.innerHTML = '<i data-lucide="menu"></i>';
          if (window.lucide) window.lucide.createIcons();
        }
      }
    });
  }

  // Anchor Links via lenis.scrollTo (with 85px offset)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();

        // Close mobile drawer if active
        if (navLinksContainer && navLinksContainer.classList.contains("active")) {
          navLinksContainer.classList.remove("active");
          if (mobileToggle) {
            mobileToggle.innerHTML = '<i data-lucide="menu"></i>';
            if (window.lucide) window.lucide.createIcons();
          }
        }

        if (lenis) {
          lenis.scrollTo(targetEl, { offset: -85 });
        } else {
          const targetPos = targetEl.getBoundingClientRect().top + window.pageYOffset - 85;
          window.scrollTo({ top: targetPos, behavior: "smooth" });
        }

        if (history.pushState) {
          history.pushState(null, null, targetId);
        }
      }
    });
  });

  // Active section indicator via IntersectionObserver (Zero scroll-listener overhead)
  const sections = document.querySelectorAll("section[id]");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navItems.forEach((item) => {
              item.classList.toggle("active", item.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-25% 0px -65% 0px", threshold: 0 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
}

/* ===================================================================
   3. HERO PARALLAX (Lightweight, No Pin, Hardware-Accelerated)
   =================================================================== */
function initHeroParallax() {
  const hero = document.getElementById("hero");
  const imageInner = document.getElementById("hero-image-inner");
  const heroContent = hero?.querySelector(".hero-content");

  if (!hero || !imageInner) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

  const heroTl = gsap.timeline({
    scrollTrigger: {
      trigger: hero,
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  heroTl.to(imageInner, {
    yPercent: 12,
    scale: 1.10,
    ease: "none"
  }, 0);

  if (heroContent) {
    heroTl.to(heroContent, {
      y: -40,
      opacity: 0.2,
      ease: "none"
    }, 0);
  }
}

/* ===================================================================
   4. CENTER STAGE EXPERIENCE (Projects & Certificates)
   =================================================================== */
async function initCenterStageExperience() {
  const projectStage = document.getElementById("projects-stage");
  const credentialStage = document.getElementById("credential-stage");

  async function loadLayout(path) {
    try {
      const response = await fetch(path, { cache: "no-cache" });
      if (!response.ok) throw new Error(`Could not load ${path}`);
      return await response.json();
    } catch (error) {
      console.warn(`Center Stage layout fallback for ${path}:`, error);
      return null;
    }
  }

  const [projectLayout, credentialLayout] = await Promise.all([
    loadLayout("assets/center-stage.json"),
    loadLayout("assets/center-stage-2.json")
  ]);

  if (projectStage) {
    const projectCards = [...projectStage.querySelectorAll("[data-stage-card]")];
    const devices = projectLayout?.shot?.devices || [];

    projectCards.forEach((card, index) => {
      const pick = Number(card.dataset.pick || index);
      const device = devices.find((item) => Number(item.pick) === pick) || devices[index] || {};
      const scrollPosition = Math.min(1, Math.max(0, Number(device.scroll) || 0));
      const centerOffset = scrollPosition - 0.5;

      card.dataset.stageScroll = String(scrollPosition);
      card.dataset.stageLane = String(Number(device.lane) || 0);
      card.setAttribute("data-center-stage-ready", "true");

      // Update stage CSS variables only on pointer-enter of that card, not on scroll
      card.addEventListener("pointerenter", () => {
        card.style.setProperty("--stage-rotate-y", `${(-centerOffset * 10).toFixed(2)}deg`);
        card.style.setProperty("--stage-z", `${((1 - Math.abs(centerOffset) * 2) * 18).toFixed(2)}px`);
      });
      card.addEventListener("pointerleave", () => {
        card.style.removeProperty("--stage-rotate-y");
        card.style.removeProperty("--stage-z");
      });
    });

    if (projectLayout?.shot?.camera) {
      const camera = projectLayout.shot.camera;
      projectStage.style.setProperty("--stage-camera-rx", `${camera.rx || 0}deg`);
      projectStage.style.setProperty("--stage-camera-ry", `${camera.ry || 0}deg`);
    }
  }

  if (!credentialStage) return;

  let credentials = [];
  try {
    const response = await fetch("assets/credentials.json", { cache: "no-cache" });
    if (response.ok) {
      const payload = await response.json();
      credentials = Array.isArray(payload) ? payload : (payload.credentials || []);
    }
  } catch (error) {
    console.info("Credentials data is not available yet; showing the empty state.");
  }

  if (!Array.isArray(credentials) || credentials.length === 0) return;

  const emptyState = credentialStage.querySelector(".credential-empty-state");
  if (emptyState) emptyState.remove();

  const devices = credentialLayout?.shot?.devices || [];
  const fragment = document.createDocumentFragment();

  credentials.forEach((item, index) => {
    const layout = devices[index] || {};
    const title = escapeHtml(item.title || "Certificate / Achievement");
    const issuer = escapeHtml(item.issuer || "Issuer not specified");
    const date = escapeHtml(item.date || item.year || "Date not specified");
    const description = escapeHtml(item.description || "Add a short description in assets/credentials.json.");
    const credentialUrl = typeof item.url === "string" && /^(https:\/\/|assets\/)/i.test(item.url) ? item.url : "";

    const card = document.createElement("article");
    card.className = "credential-card";
    const lane = Number(layout.lane) || 0;
    card.dataset.lane = String(lane);
    card.dataset.pick = String(index);
    card.style.setProperty("--credential-lane", String(lane));
    card.style.setProperty("--credential-order", String(index));
    card.innerHTML = `
      <div class="credential-card-inner">
        <div class="credential-card-face credential-card-front">
          <span class="credential-card-kicker">${escapeHtml(item.type || "CREDENTIAL")}</span>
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
            ${credentialUrl ? `<a href="${escapeHtml(credentialUrl)}" target="_blank" rel="noopener noreferrer">View credential ↗</a>` : "<span>Credential link not added</span>"}
            <button type="button" class="credential-flip-btn" aria-pressed="true">Back</button>
          </div>
        </div>
      </div>`;
    fragment.appendChild(card);
  });

  credentialStage.appendChild(fragment);

  // Batch reveal for dynamically loaded credentials (once: true, no rotateX/Y)
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    const credCards = credentialStage.querySelectorAll(".credential-card");
    if (credCards.length > 0) {
      ScrollTrigger.batch(credCards, {
        start: "top 88%",
        once: true,
        onEnter: (batch) => {
          gsap.fromTo(
            batch,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform,opacity"
            }
          );
        }
      });
    }
  }

  credentialStage.addEventListener("click", (event) => {
    const button = event.target.closest(".credential-flip-btn");
    if (!button) return;
    const card = button.closest(".credential-card");
    if (!card) return;
    const flipped = card.classList.toggle("is-flipped");
    card.querySelectorAll(".credential-flip-btn").forEach((control) => {
      control.setAttribute("aria-pressed", String(flipped));
    });
  });

  if (window.lucide) window.lucide.createIcons();
  if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
}

/* ===================================================================
   5. SCROLL REVEALS (Unified ScrollTrigger.batch, 60fps Once-Only)
   =================================================================== */
function initScrollReveals() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

  // Reveal Section Headers (badge, title, subtitle)
  const sections = document.querySelectorAll("section");
  sections.forEach((sec) => {
    const headers = sec.querySelectorAll(".section-badge, .section-title, .section-subtitle");
    if (headers.length > 0) {
      gsap.from(headers, {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sec,
          start: "top 88%",
          once: true
        },
        clearProps: "transform,opacity"
      });
    }
  });

  // Reveal cards using ONE unified once-only ScrollTrigger.batch:
  // from y:40, opacity:0, duration .7, ease power3.out, start 'top 88%', once:true
  const cards = document.querySelectorAll(
    ".glass-card, .stack-card, .terminal-shell, .contact-split-box, .credential-empty-state, .stage-card"
  );

  if (cards.length > 0) {
    ScrollTrigger.batch(cards, {
      start: "top 88%",
      once: true,
      onEnter: (batch) => {
        gsap.fromTo(
          batch,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity"
          }
        );
      }
    });
  }
}

/* ===================================================================
   6. ZONE OBSERVERS (Off-screen Animation Pause)
   =================================================================== */
function initZoneObservers() {
  if (!("IntersectionObserver" in window)) return;

  const targets = document.querySelectorAll(".room-zone, #dev-room, .developer-room-container");
  if (targets.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("animations-paused");
      } else {
        entry.target.classList.add("animations-paused");
      }
    });
  }, { threshold: 0.05 });

  targets.forEach((el) => observer.observe(el));
}

/* ===================================================================
   7. REAL-TIME WALL CLOCK (About Zone)
   =================================================================== */
function initWallClock() {
  const isMobile = window.innerWidth < 768;
  if (isMobile) return;

  const clockEl = document.getElementById("wall-clock");
  if (!clockEl) return;

  const hourHand = clockEl.querySelector(".hand-hour");
  const minHand = clockEl.querySelector(".hand-minute");
  const secHand = clockEl.querySelector(".hand-second");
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

    hourHand.setAttribute("transform", `rotate(${hrDeg.toFixed(1)})`);
    minHand.setAttribute("transform", `rotate(${minDeg.toFixed(1)})`);
    secHand.setAttribute("transform", `rotate(${secDeg.toFixed(1)})`);
  }

  const aboutZone = document.querySelector('section[data-zone="bookshelf"], #about');
  if ("IntersectionObserver" in window && aboutZone) {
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
   8. APPOINTMENT BOOKING MODAL
   =================================================================== */
function initAppointmentBooking() {
  const modal = document.getElementById("appointment-modal");
  const closeBtn = document.getElementById("close-modal-btn");
  const cancelBtn = document.getElementById("cancel-booking-btn");
  const triggers = document.querySelectorAll(".open-booking-trigger, #open-appointment-btn");
  const bookingForm = document.getElementById("booking-form");
  const dateInput = document.getElementById("book-date");

  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  function openModal() {
    if (!modal) return;
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (lenis) lenis.stop();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lenis) lenis.start();
  }

  triggers.forEach((btn) => btn.addEventListener("click", (e) => {
    e.preventDefault();
    openModal();
  }));

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (cancelBtn) cancelBtn.addEventListener("click", closeModal);

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("active")) {
      closeModal();
    }
  });

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("book-name")?.value || "";
      const email = document.getElementById("book-email")?.value || "";
      const date = document.getElementById("book-date")?.value || "";
      const time = document.getElementById("book-time")?.value || "";
      const topic = document.getElementById("book-topic")?.value || "";
      const note = document.getElementById("book-note")?.value || "";

      const subject = encodeURIComponent(`[Appointment Request] ${topic} - ${name}`);
      const body = encodeURIComponent(
        `Hi Nitesh,\n\nI would like to schedule an appointment with you.\n\n` +
        `• Name: ${name}\n` +
        `• Email: ${email}\n` +
        `• Requested Date: ${date}\n` +
        `• Time Slot: ${time}\n` +
        `• Topic: ${topic}\n` +
        `• Note: ${note || "None"}\n\n` +
        `Looking forward to connecting!`
      );

      closeModal();
      showToast("Appointment details prepared! Opening email client...", "success");

      setTimeout(() => {
        window.location.href = `mailto:niteshh.kumar@icloud.com?subject=${subject}&body=${body}`;
      }, 400);
    });
  }
}

/* ===================================================================
   9. INTERACTIVE CLI TERMINAL
   =================================================================== */
function initInteractiveTerminal() {
  const input = document.getElementById("terminal-input");
  const output = document.getElementById("terminal-output");
  const submitBtn = document.getElementById("terminal-submit-btn");
  const clearBtn = document.getElementById("btn-clear-term");
  const quickChips = document.querySelectorAll(".chip-btn");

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
      const openBtn = document.querySelector(".open-booking-trigger, #open-appointment-btn");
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
1. Python-Scripts 10-Task Verification Suite (Python 3.15, pytest, Mutation &amp; Property Testing)<br>
2. Number Guesser AI (Python 3, Algorithms, Statistics)<br>
3. Personal Dotfiles &amp; Automation (Zsh, Bash, Neovim, tmux)<br>
4. Weather CLI Utility &amp; Modern Portfolio Site
`,
    "git status": () => `
On branch <span class="text-accent">main</span><br>
Your branch is up to date with 'origin/main'.<br>
nothing to commit, working tree clean.
`,
    contact: () => `
• Email   : <a href="mailto:niteshh.kumar@icloud.com" class="text-accent">niteshh.kumar@icloud.com</a><br>
• LinkedIn: <a href="https://www.linkedin.com/in/nitesh-kumar-7b1071380/" target="_blank" rel="noopener noreferrer" class="text-accent">linkedin.com/in/nitesh-kumar-7b1071380</a><br>
• GitHub  : <a href="https://github.com/nitteshx" target="_blank" class="text-accent">github.com/nitteshx</a>
`
  };

  function executeCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    const row = document.createElement("div");
    row.className = "term-line";
    row.innerHTML = `<span class="term-prompt">nitesh@nst:~$</span> <span class="term-cmd">${escapeHtml(raw)}</span>`;
    output.appendChild(row);

    if (cmd === "clear") {
      output.innerHTML = "";
    } else if (commands[cmd]) {
      const res = document.createElement("div");
      res.className = "term-output";
      res.innerHTML = typeof commands[cmd] === "function" ? commands[cmd]() : commands[cmd];
      output.appendChild(res);
    } else {
      const err = document.createElement("div");
      err.className = "term-output";
      err.innerHTML = `<span style="color:#f87171;">zsh: command not found: ${escapeHtml(raw)}. Type <strong class="text-accent">help</strong>.</span>`;
      output.appendChild(err);
    }

    output.scrollTop = output.scrollHeight;
    input.value = "";
  }

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") executeCommand(input.value);
  });

  if (submitBtn) {
    submitBtn.addEventListener("click", () => {
      executeCommand(input.value);
      input.focus();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      output.innerHTML = "";
    });
  }

  quickChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const cmd = chip.getAttribute("data-cmd");
      if (cmd) {
        input.value = cmd;
        executeCommand(cmd);
      }
    });
  });
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.innerText = text;
  return div.innerHTML;
}

/* ===================================================================
   10. CONTACT FORM DISPATCHER
   =================================================================== */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name").value;
    const email = document.getElementById("contact-email").value;
    const subject = document.getElementById("contact-subject").value || "Portfolio Inquiry";
    const msg = document.getElementById("contact-msg").value;

    const mailSubject = encodeURIComponent(`[Portfolio] ${subject} - ${name}`);
    const body = encodeURIComponent(`Hi Nitesh,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`);

    showToast("Opening email client...", "success");
    setTimeout(() => {
      window.location.href = `mailto:niteshh.kumar@icloud.com?subject=${mailSubject}&body=${body}`;
    }, 400);
  });
}

/* ===================================================================
   11. TOP PROGRESS BAR (Lenis or rAF-throttled fallback)
   =================================================================== */
function initScrollProgressBar() {
  const bar = document.getElementById("scroll-progress");
  if (!bar) return;

  function updateBar(scroll, max) {
    if (max > 0) {
      const p = Math.min(100, Math.max(0, (scroll / max) * 100));
      bar.style.width = `${p}%`;
    }
  }

  if (lenis) {
    lenis.on("scroll", (e) => {
      updateBar(e.scroll, e.limit);
    });
  } else {
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const total = document.documentElement.scrollHeight - window.innerHeight;
          updateBar(window.pageYOffset, total);
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }
}

/* ===================================================================
   12. TOAST SYSTEM
   =================================================================== */
function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i data-lucide="check-circle" style="color:#00f0ff; width:16px; height:16px;"></i> <span>${message}</span>`;
  container.appendChild(toast);

  if (window.lucide) window.lucide.createIcons();

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
