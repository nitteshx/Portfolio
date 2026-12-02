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

  // 13. AI Assistant Chatbot ("Let's Talk")
  try {
    initAiChatAssistant();
  } catch (err) {
    console.warn("AI Chat Assistant error:", err);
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
  const timeSelect = document.getElementById("book-time");
  const confirmationEl = document.getElementById("booking-confirmation");
  const summaryBox = document.getElementById("booking-summary-box");
  const gcalLink = document.getElementById("booking-gcal-link");
  const icsBtn = document.getElementById("booking-ics-btn");
  const doneBtn = document.getElementById("booking-done-btn");
  const submitBtn = document.getElementById("submit-booking-btn");

  function getBookings() {
    try {
      return JSON.parse(localStorage.getItem("nitesh-bookings") || "[]");
    } catch {
      return [];
    }
  }

  function syncBookedSlots(selectedDate) {
    if (!timeSelect) return;
    const bookedForDate = new Set(
      getBookings().filter((b) => b.date === selectedDate).map((b) => b.time)
    );
    let availableCount = 0;
    Array.from(timeSelect.options).forEach((opt) => {
      if (!opt.value) return;
      const isBooked = bookedForDate.has(opt.value);
      opt.hidden = isBooked;
      opt.disabled = isBooked;
      if (!isBooked) availableCount++;
    });
    if (bookedForDate.has(timeSelect.value)) {
      timeSelect.value = "";
    }
    if (submitBtn) {
      submitBtn.disabled = availableCount === 0;
    }
  }

  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;
    dateInput.value = today;
    syncBookedSlots(today);
    dateInput.addEventListener("change", () => syncBookedSlots(dateInput.value));
  }

  function resetBookingView() {
    if (bookingForm) bookingForm.hidden = false;
    if (confirmationEl) confirmationEl.hidden = true;
    if (dateInput) syncBookedSlots(dateInput.value);
  }

  function openModal() {
    if (!modal) return;
    resetBookingView();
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
  if (doneBtn) doneBtn.addEventListener("click", closeModal);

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
    bookingForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("book-name")?.value.trim() || "";
      const email = document.getElementById("book-email")?.value.trim() || "";
      const date = document.getElementById("book-date")?.value || "";
      const time = document.getElementById("book-time")?.value || "";
      const topic = document.getElementById("book-topic")?.value || "";
      const note = document.getElementById("book-note")?.value.trim() || "";

      const calDate = date.replace(/-/g, "");
      if (summaryBox) {
        summaryBox.innerHTML = `
          <strong>Name:</strong> ${escapeHtml(name)} (${escapeHtml(email)})<br>
          <strong>Date:</strong> ${escapeHtml(date)}<br>
          <strong>Time (IST):</strong> ${escapeHtml(time)}<br>
          <strong>Topic:</strong> ${escapeHtml(topic)}<br>
          <strong>Note:</strong> ${escapeHtml(note || "None")}<br>
          <strong>Delivery:</strong> <span id="booking-delivery-status">Sending to Nitesh's inbox...</span>
        `;
      }

      if (gcalLink && calDate) {
        const gcalUrl = new URL("https://calendar.google.com/calendar/render");
        gcalUrl.searchParams.set("action", "TEMPLATE");
        gcalUrl.searchParams.set("text", `Meeting with Nitesh Kumar — ${topic}`);
        gcalUrl.searchParams.set("dates", `${calDate}T110000Z/${calDate}T113000Z`);
        gcalUrl.searchParams.set("details", `Booked by ${name} (${email})\nSlot (IST): ${time}\nNote: ${note || "None"}`);
        gcalLink.href = gcalUrl.toString();
      }

      if (icsBtn && calDate) {
        icsBtn.onclick = () => {
          const ics = [
            "BEGIN:VCALENDAR",
            "VERSION:2.0",
            "BEGIN:VEVENT",
            `SUMMARY:Meeting with Nitesh Kumar - ${topic}`,
            `DTSTART:${calDate}T110000Z`,
            `DTEND:${calDate}T113000Z`,
            `DESCRIPTION:Booked by ${name} (${email}) | Slot (IST): ${time}`,
            "END:VEVENT",
            "END:VCALENDAR"
          ].join("\r\n");
          const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = `nitesh-appointment-${calDate}.ics`;
          a.click();
          URL.revokeObjectURL(a.href);
        };
      }

      try {
        const saved = getBookings();
        saved.push({ name, email, date, time, topic, note, createdAt: new Date().toISOString() });
        localStorage.setItem("nitesh-bookings", JSON.stringify(saved));
        syncBookedSlots(date);
      } catch {}

      bookingForm.hidden = true;
      if (confirmationEl) confirmationEl.hidden = false;
      if (window.lucide) window.lucide.createIcons();
      bookingForm.reset();
      if (dateInput) {
        dateInput.value = new Date().toISOString().split("T")[0];
        syncBookedSlots(dateInput.value);
      }
      showToast("Appointment booked!", "success");

      // Send email in background without blocking the UI
      fetch("https://formsubmit.co/ajax/16d7e789025906c352dc45f1c8c1efb3", {
        method: "POST",
        keepalive: true,
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `[APPOINTMENT BOOKING] ${topic} — ${name} (${date} • ${time})`,
          _template: "table",
          _captcha: "false",
          Category: "APPOINTMENT BOOKING",
          Name: name,
          Email: email,
          Date: date,
          Time_IST: time,
          Topic: topic,
          Note: note || "None"
        })
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((payload) => {
          const statusEl = document.getElementById("booking-delivery-status");
          if (!statusEl) return;
          const ok = payload && (payload.success === true || payload.success === "true");
          statusEl.textContent = ok
            ? "Sent to Nitesh's inbox ✓"
            : (payload?.message || "Saved on portal");
        })
        .catch(() => {
          const statusEl = document.getElementById("booking-delivery-status");
          if (statusEl) statusEl.textContent = "Saved on portal";
        });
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
Student at Newton School of Technology × ADYPU, Pune (Batch of 2026).<br>
Focus: Python, C, AI &amp; ML coursework, open-source contributions, and automated testing.
`,
    skills: () => `
<span class="text-accent">=== CORE SKILLS ===</span><br>
1. Python &amp; C   : C language, if-elif-else, nested conditions, for/while &amp; nested loops, pattern printing, functions, recursion, lists, strings<br>
2. Terminal/CLI : Zsh, Bash Scripting, Linux POSIX tools, VS Code<br>
3. Git &amp; GitHub : Branching, PRs, Git actions, CI/CD<br>
4. AI &amp; ML      : Coding 1.0/2.0, Attention, Tokens &amp; Embeddings, Scaling Laws, Pre-Training/Fine-Tuning, Perplexity, Supervised/Unsupervised ML
`,
    projects: () => `
<span class="text-accent">=== FEATURED PROJECTS ===</span><br>
1. Python-Scripts Verification Suite (Python 3.15, pytest, Mutation &amp; Property Testing)<br>
2. Perplexity Explorer (HTML5, CSS3, Vanilla JS, LLM Perplexity)<br>
3. My Portfolio (HTML5, CSS3, Vanilla JS, GSAP, Lenis)<br>
4. Futurix — AI Career Simulator (React, Vite, FastAPI, Ollama Gemma)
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
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const subject = document.getElementById("contact-subject").value.trim() || "Portfolio Inquiry";
    const msg = document.getElementById("contact-msg").value.trim();

    form.reset();
    showToast("Direct message sent to Nitesh!", "success");

    fetch("https://formsubmit.co/ajax/16d7e789025906c352dc45f1c8c1efb3", {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: `[DIRECT MESSAGE] ${subject} — ${name}`,
        _template: "table",
        _captcha: "false",
        Category: "DIRECT CONTACT MESSAGE",
        Name: name,
        Email: email,
        Subject: subject,
        Message: msg
      })
    }).catch(() => {});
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

/* ===================================================================
   13. MULTILINGUAL AI ASSISTANT CHATBOT ("Help") + VOICE INPUT
   =================================================================== */
function initAiChatAssistant() {
  const modal = document.getElementById("ai-chat-modal");
  const openBtn = document.getElementById("nav-lets-talk");
  const closeBtn = document.getElementById("close-ai-chat-btn");
  const messagesEl = document.getElementById("ai-chat-messages");
  const form = document.getElementById("ai-chat-form");
  const input = document.getElementById("ai-chat-input");
  const langSelect = document.getElementById("ai-lang-select");
  const voiceBtn = document.getElementById("ai-voice-btn");
  const chips = document.querySelectorAll("[data-ai-q]");

  if (!modal || !openBtn || !messagesEl || !form || !input) return;

  let lastTopic = null;
  const variantIdx = {};

  function pickVariant(id, list) {
    const idx = variantIdx[id] || 0;
    variantIdx[id] = (idx + 1) % list.length;
    return list[idx];
  }

  const speechLocale = {
    auto: "en-IN", en: "en-IN", hi: "hi-IN", hinglish: "hi-IN", bho: "hi-IN",
    mr: "mr-IN", bn: "bn-IN", ta: "ta-IN", te: "te-IN",
    gu: "gu-IN", kn: "kn-IN", pa: "pa-IN"
  };

  const bhojpuriRomanMarkers = /\b(raua|raura|hamar|tohar|kaisan|ka hal|ba|bani|bate|batawa|batai|banawal|sikhle|kahe|eh|kahan ba|ka ba)\b/i;
  const bhojpuriDevaMarkers = /(रउआ|रउरा|हमार|तोहार|कइसन|का हाल|बानी|बाटे|बताईं|बताव|बनावल|सीखल|का बा|कहाँ बा)/;
  const hinglishMarkers = /\b(kya|kaise|kahan|kaun|kab|kyun|kyunki|batao|bata|mujhe|tum|tumhara|tumhare|aap|aapka|mera|meri|mere|karo|karna|kare|hain|hai|nahi|nahin|chahiye|banaya|kaam|padhai|padhta|hasao|chutkula|sunao|suna|doosra|dusra|naya|ek aur|bhai|yaar|dhanyawad|shukriya|badhiya|mast|sahi|milna|baat|dikhao)\b/i;
  const marathiMarkers = /(तुझे|तुझा|तुमचे|काय|कसे|कुठे|सांगा|आहेत|माहिती|कौशल्ये)/;

  function detectLang(text) {
    const selected = langSelect ? langSelect.value : "auto";
    if (selected && selected !== "auto") return selected;
    if (/[\u0980-\u09FF]/.test(text)) return "bn";
    if (/[\u0B80-\u0BFF]/.test(text)) return "ta";
    if (/[\u0C00-\u0C7F]/.test(text)) return "te";
    if (/[\u0A80-\u0AFF]/.test(text)) return "gu";
    if (/[\u0C80-\u0CFF]/.test(text)) return "kn";
    if (/[\u0A00-\u0A7F]/.test(text)) return "pa";
    if (/[\u0900-\u097F]/.test(text)) {
      if (bhojpuriDevaMarkers.test(text)) return "bho";
      if (marathiMarkers.test(text)) return "mr";
      return "hi";
    }
    if (bhojpuriRomanMarkers.test(text)) return "bho";
    if (hinglishMarkers.test(text)) return "hinglish";
    return "en";
  }

  const i18n = {
    about: {
      en: [
        `Hey! I'm <strong>Nitesh Kumar</strong>, a 1st Year B.Tech CSE (AI &amp; ML) student at <strong>Newton School of Technology &times; ADYPU, Pune</strong> (Batch of 2026). I'm passionate about <strong>open source</strong>, Python, C, and AI &amp; Machine Learning.`,
        `I'm studying Computer Science (AI &amp; ML) at <strong>Newton School of Technology &times; ADYPU, Pune</strong>. Outside classes, I contribute to open-source repositories, build full-stack AI apps like Futurix, and craft interactive web tools.`
      ],
      hi: [
        `नमस्ते! मैं <strong>नीतेश कुमार</strong> हूँ — <strong>Newton School of Technology × ADYPU, पुणे</strong> में 1st Year B.Tech CSE (AI &amp; ML) का छात्र हूँ (Batch 2026)। मुझे <strong>Open Source</strong>, Python, C और AI/ML में गहरी रुचि है।`,
        `मैं NST × ADYPU, पुणे से AI &amp; ML में इंजीनियरिंग कर रहा हूँ। मैं Open Source योगदान, Python टेस्टिंग और AI प्रोजेक्ट्स बनाने पर काम करता हूँ।`
      ],
      hinglish: [
        `Hey! Main <strong>Nitesh Kumar</strong> hoon — <strong>Newton School of Technology × ADYPU, Pune</strong> me 1st Year B.Tech CSE (AI &amp; ML) student hoon (Batch 2026). Mujhe <strong>open source</strong>, Python, C aur AI/ML me kaafi interest hai!`,
        `Main NST × ADYPU, Pune me Computer Science (AI &amp; ML) padh raha hoon. Classes ke alawa main open-source repos me contribute karta hoon aur Futurix jaise AI apps banata hoon.`
      ],
      bho: [
        `प्रणाम! हम <strong>नीतेश कुमार</strong> बानी — <strong>Newton School of Technology × ADYPU, पुणे</strong> में B.Tech CSE (AI &amp; ML) के पहिला साल के छात्र बानी। हमरा <strong>Open Source</strong>, Python, C आ AI/ML में बहुत मन लागेला!`,
        `हम NST × ADYPU, पुणे से AI &amp; ML पढ़त बानी आ Python, Open Source आ नया AI प्रोजेक्ट्स बनावत बानी।`
      ],
      mr: [`नमस्कार! मी <strong>नीतेश कुमार</strong> आहे — <strong>Newton School of Technology × ADYPU, पुणे</strong> येथे B.Tech CSE (AI &amp; ML) पहिल्या वर्षाचा विद्यार्थी आहे. मला Open Source, Python, C आणि AI/ML मध्ये विशेष रस आहे.`],
      bn: [`নমস্কার! আমি <strong>নীতেশ কুমার</strong> — <strong>Newton School of Technology × ADYPU, পুনে</strong>-তে B.Tech CSE (AI &amp; ML)-এর প্রথম বর্ষের ছাত্র। আমি Open Source, Python, C এবং AI/ML নিয়ে কাজ করি।`],
      ta: [`வணக்கம்! நான் <strong>நிதேஷ் குமார்</strong> — <strong>Newton School of Technology × ADYPU, புனே</strong>-வில் B.Tech CSE (AI &amp; ML) முதலாம் ஆண்டு மாணவர். Open Source, Python, C மற்றும் AI/ML மீது ஆர்வம் கொண்டவன்.`],
      te: [`నమస్కారం! నేను <strong>నితేష్ కుమార్</strong> — <strong>Newton School of Technology × ADYPU, పూణే</strong>లో B.Tech CSE (AI &amp; ML) మొదటి సంవత్సరం విద్యార్థిని. నాకు Open Source, Python, C మరియు AI/ML అంటే చాలా ఆసక్తి.`],
      gu: [`નમસ્તે! હું <strong>નીતેશ કુમાર</strong> છું — <strong>Newton School of Technology × ADYPU, પુણે</strong>માં B.Tech CSE (AI &amp; ML)નો વિદ્યાર્થી છું. મને Open Source, Python, C અને AI/MLમાં રસ છે.`],
      kn: [`ನಮಸ್ಕಾರ! ನಾನು <strong>ನಿತೇಶ್ ಕುಮಾರ್</strong> — <strong>Newton School of Technology × ADYPU, ಪುಣೆ</strong>ಯಲ್ಲಿ B.Tech CSE (AI &amp; ML) ಮೊದಲ ವರ್ಷದ ವಿದ್ಯಾರ್ಥಿ. ನನಗೆ Open Source, Python, C ಮತ್ತು AI/ML ನಲ್ಲಿ ಆಸಕ್ತಿ ಇದೆ.`],
      pa: [`ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ <strong>ਨਿਤੇਸ਼ ਕੁਮਾਰ</strong> ਹਾਂ — <strong>Newton School of Technology × ADYPU, ਪੁਣੇ</strong> ਵਿੱਚ B.Tech CSE (AI &amp; ML) ਦਾ ਵਿਦਿਆਰਥੀ ਹਾਂ। ਮੈਨੂੰ Open Source, Python, C ਅਤੇ AI/ML ਵਿੱਚ ਦਿਲਚਸਪੀ ਹੈ।`]
    },
    projects: {
      en: [
        `Here are my 4 featured projects:<br>1. <a href="python-scripts.html">Python-Scripts — Verification Suite</a> (S-AI-Projects, Python 3.15, pytest)<br>2. <a href="https://github.com/nitteshx/Perplexity" target="_blank" rel="noopener noreferrer">Perplexity Explorer ↗</a> (Interactive LLM Perplexity Visualizer)<br>3. <a href="portfolio.html">My Portfolio</a> (<a href="https://portfolio-kappa-rosy-svalg3fhns.vercel.app/" target="_blank" rel="noopener noreferrer">Live on Vercel ↗</a>)<br>4. <a href="futurix.html">Futurix — AI Career Simulator</a> (React, Vite, FastAPI, Ollama Gemma)`,
        `My main builds are <strong>Python-Scripts</strong> (10 verified open-source PRs), <strong>Perplexity Explorer</strong>, <strong>My Portfolio</strong>, and <strong>Futurix</strong> (Hacktoberfest full-stack AI app). Ask me about any of them!`
      ],
      hi: [
        `मेरे 4 मुख्य प्रोजेक्ट्स:<br>1. <a href="python-scripts.html">Python-Scripts — Verification Suite</a> (Open Source, Python 3.15, pytest)<br>2. <a href="https://github.com/nitteshx/Perplexity" target="_blank" rel="noopener noreferrer">Perplexity Explorer ↗</a> (LLM Perplexity विज़ुअलाइज़र)<br>3. <a href="portfolio.html">My Portfolio</a> (<a href="https://portfolio-kappa-rosy-svalg3fhns.vercel.app/" target="_blank" rel="noopener noreferrer">Live ↗</a>)<br>4. <a href="futurix.html">Futurix — AI Career Simulator</a> (React, FastAPI, Ollama Gemma)`
      ],
      hinglish: [
        `Mere 4 main projects ye hain:<br>1. <a href="python-scripts.html">Python-Scripts — Verification Suite</a> (S-AI-Projects ke 10 verified PRs)<br>2. <a href="https://github.com/nitteshx/Perplexity" target="_blank" rel="noopener noreferrer">Perplexity Explorer ↗</a> (LLM Perplexity Visualizer)<br>3. <a href="portfolio.html">My Portfolio</a> (<a href="https://portfolio-kappa-rosy-svalg3fhns.vercel.app/" target="_blank" rel="noopener noreferrer">Live on Vercel ↗</a>)<br>4. <a href="futurix.html">Futurix — AI Career Simulator</a> (React, FastAPI, Ollama Gemma)`
      ],
      bho: [
        `हमार 4 गो मुख्य प्रोजेक्ट्स ई बा:<br>1. <a href="python-scripts.html">Python-Scripts — Verification Suite</a> (S-AI-Projects, 10 Verified PRs)<br>2. <a href="https://github.com/nitteshx/Perplexity" target="_blank" rel="noopener noreferrer">Perplexity Explorer ↗</a> (LLM Perplexity Visualizer)<br>3. <a href="portfolio.html">My Portfolio</a> (<a href="https://portfolio-kappa-rosy-svalg3fhns.vercel.app/" target="_blank" rel="noopener noreferrer">Live ↗</a>)<br>4. <a href="futurix.html">Futurix — AI Career Simulator</a> (React, FastAPI, Ollama Gemma)`
      ],
      mr: [`माझे 4 प्रमुख प्रोजेक्ट्स:<br>1. <a href="python-scripts.html">Python-Scripts</a> (10 Verified PRs)<br>2. <a href="https://github.com/nitteshx/Perplexity" target="_blank" rel="noopener noreferrer">Perplexity Explorer ↗</a><br>3. <a href="portfolio.html">My Portfolio</a><br>4. <a href="futurix.html">Futurix — AI Career Simulator</a>`],
      bn: [`আমার ৪টি প্রধান প্রজেক্ট:<br>1. <a href="python-scripts.html">Python-Scripts</a><br>2. <a href="https://github.com/nitteshx/Perplexity" target="_blank" rel="noopener noreferrer">Perplexity Explorer ↗</a><br>3. <a href="portfolio.html">My Portfolio</a><br>4. <a href="futurix.html">Futurix — AI Career Simulator</a>`],
      ta: [`எனது 4 முக்கிய திட்டங்கள்:<br>1. <a href="python-scripts.html">Python-Scripts</a><br>2. <a href="https://github.com/nitteshx/Perplexity" target="_blank" rel="noopener noreferrer">Perplexity Explorer ↗</a><br>3. <a href="portfolio.html">My Portfolio</a><br>4. <a href="futurix.html">Futurix — AI Career Simulator</a>`],
      te: [`నా 4 ప్రధాన ప్రాజెక్ట్స్:<br>1. <a href="python-scripts.html">Python-Scripts</a><br>2. <a href="https://github.com/nitteshx/Perplexity" target="_blank" rel="noopener noreferrer">Perplexity Explorer ↗</a><br>3. <a href="portfolio.html">My Portfolio</a><br>4. <a href="futurix.html">Futurix — AI Career Simulator</a>`],
      gu: [`મારા 4 મુખ્ય પ્રોજેક્ટ્સ:<br>1. <a href="python-scripts.html">Python-Scripts</a><br>2. <a href="https://github.com/nitteshx/Perplexity" target="_blank" rel="noopener noreferrer">Perplexity Explorer ↗</a><br>3. <a href="portfolio.html">My Portfolio</a><br>4. <a href="futurix.html">Futurix — AI Career Simulator</a>`],
      kn: [`ನನ್ನ 4 ಪ್ರಮುಖ ಪ್ರಾಜೆಕ್ಟ್‌ಗಳು:<br>1. <a href="python-scripts.html">Python-Scripts</a><br>2. <a href="https://github.com/nitteshx/Perplexity" target="_blank" rel="noopener noreferrer">Perplexity Explorer ↗</a><br>3. <a href="portfolio.html">My Portfolio</a><br>4. <a href="futurix.html">Futurix — AI Career Simulator</a>`],
      pa: [`ਮੇਰੇ 4 ਮੁੱਖ ਪ੍ਰੋਜੈਕਟ:<br>1. <a href="python-scripts.html">Python-Scripts</a><br>2. <a href="https://github.com/nitteshx/Perplexity" target="_blank" rel="noopener noreferrer">Perplexity Explorer ↗</a><br>3. <a href="portfolio.html">My Portfolio</a><br>4. <a href="futurix.html">Futurix — AI Career Simulator</a>`]
    },
    futurix: {
      en: [`I built <strong>Futurix — AI Career Simulator</strong> during Hacktoberfest (<a href="https://github.com/nitteshx/Futurix/tree/member3-simulator" target="_blank" rel="noopener noreferrer">nitteshx/Futurix ↗</a>): a React 19 + Vite workspace connected to a FastAPI + Ollama (<code>gemma3:1b</code>) backend (<code>POST /api/simulation</code>) for personalized career guidance.<br>• <a href="futurix.html">Open Futurix breakdown ↗</a>`],
      hi: [`मैंने Hacktoberfest में <strong>Futurix — AI Career Simulator</strong> बनाया (<a href="https://github.com/nitteshx/Futurix/tree/member3-simulator" target="_blank" rel="noopener noreferrer">nitteshx/Futurix ↗</a>): React 19 + Vite फ्रंटएंड और FastAPI + Ollama (<code>gemma3:1b</code>) बैकएंड के साथ पर्सनलाइज़्ड करियर गाइडेंस।<br>• <a href="futurix.html">पूरी जानकारी देखें ↗</a>`],
      hinglish: [`Maine Hacktoberfest me <strong>Futurix — AI Career Simulator</strong> banaya (<a href="https://github.com/nitteshx/Futurix/tree/member3-simulator" target="_blank" rel="noopener noreferrer">nitteshx/Futurix ↗</a>): React 19 + Vite UI ko FastAPI + Ollama (<code>gemma3:1b</code>) ke <code>POST /api/simulation</code> API se joda personalized career guidance ke liye.<br>• <a href="futurix.html">Futurix details dekhein ↗</a>`],
      bho: [`हम Hacktoberfest में <strong>Futurix — AI Career Simulator</strong> बनवलीं (<a href="https://github.com/nitteshx/Futurix/tree/member3-simulator" target="_blank" rel="noopener noreferrer">nitteshx/Futurix ↗</a>): React 19 + Vite फ्रंटएंड आ FastAPI + Ollama (<code>gemma3:1b</code>) बैकएंड से जुड़ल करियर गाइडेंस सिस्टम।<br>• <a href="futurix.html">पूरा डिटेल देखीं ↗</a>`]
    },
    "python-scripts": {
      en: [`In <strong>Python-Scripts</strong> (<a href="https://github.com/S-AI-Projects/Python-Scripts" target="_blank" rel="noopener noreferrer">S-AI-Projects/Python-Scripts ↗</a>), I completed 10 verified PRs (<code>#95</code>–<code>#120</code>) covering pure functions, boundary domains, differential oracle testing, VADER/NLTK invariants, <code>O(1)</code> benchmarks, and mutation-resistant tests.<br>• <a href="python-scripts.html">See all verified tasks ↗</a>`],
      hi: [`<strong>Python-Scripts</strong> (<a href="https://github.com/S-AI-Projects/Python-Scripts" target="_blank" rel="noopener noreferrer">S-AI-Projects/Python-Scripts ↗</a>) में मैंने 10 सत्यापित PRs (<code>#95</code>–<code>#120</code>) पूरे किए — जिनमें प्योर फ़ंक्शंस, बाउंड्री टेस्टिंग, NLTK इनवेरिएंट्स और म्यूटेशन टेस्ट्स शामिल हैं।<br>• <a href="python-scripts.html">सभी टास्क देखें ↗</a>`],
      hinglish: [`<strong>Python-Scripts</strong> (<a href="https://github.com/S-AI-Projects/Python-Scripts" target="_blank" rel="noopener noreferrer">S-AI-Projects/Python-Scripts ↗</a>) me maine 10 verified PRs (<code>#95</code>–<code>#120</code>) kiye — pure functions, boundary domains, VADER/NLTK invariants, <code>O(1)</code> benchmarks aur mutation-resistant tests with <code>check.py</code>.<br>• <a href="python-scripts.html">Saare tasks dekhein ↗</a>`],
      bho: [`<strong>Python-Scripts</strong> (<a href="https://github.com/S-AI-Projects/Python-Scripts" target="_blank" rel="noopener noreferrer">S-AI-Projects/Python-Scripts ↗</a>) में हम 10 गो verified PRs (<code>#95</code>–<code>#120</code>) कइनी — pure functions, boundary testing आ <code>check.py</code> से automated verification के साथ।<br>• <a href="python-scripts.html">सब टास्क देखीं ↗</a>`]
    },
    "perplexity-project": {
      en: [`I built <strong>Perplexity Explorer</strong> (<a href="https://perplexity-cops8.vercel.app/" target="_blank" rel="noopener noreferrer">Live on Vercel ↗</a>) — an interactive web app where you can test sentences, adjust token probabilities, and watch <strong>surprise</strong> and <strong>perplexity</strong> update live.<br>• <a href="perplexity.html">Open Perplexity Explorer details ↗</a>`],
      hi: [`मैंने <strong>Perplexity Explorer</strong> (<a href="https://perplexity-cops8.vercel.app/" target="_blank" rel="noopener noreferrer">Vercel पर लाइव ↗</a>) बनाया — एक इंटरैक्टिव वेब ऐप जहाँ आप वाक्यों और टोकन प्रोबेबिलिटी से <strong>Surprise</strong> और <strong>Perplexity</strong> लाइव देख सकते हैं।<br>• <a href="perplexity.html">पूरी जानकारी देखें ↗</a>`],
      hinglish: [`Maine <strong>Perplexity Explorer</strong> (<a href="https://perplexity-cops8.vercel.app/" target="_blank" rel="noopener noreferrer">Vercel pe live ↗</a>) banaya — ek interactive web tool jisme aap sentence aur token probability badal ke live <strong>Surprise</strong> aur <strong>Perplexity</strong> calculate kar sakte ho.<br>• <a href="perplexity.html">Details dekhein ↗</a>`],
      bho: [`हम <strong>Perplexity Explorer</strong> (<a href="https://perplexity-cops8.vercel.app/" target="_blank" rel="noopener noreferrer">Vercel पर लाइव ↗</a>) बनवलीं — एहमें रउआ वाक्य आ token probability बदल के लाइव <strong>Surprise</strong> आ <strong>Perplexity</strong> देख सकेनी।<br>• <a href="perplexity.html">पूरा विवरण देखीं ↗</a>`]
    },
    portfolio: {
      en: [`I built <strong>My Portfolio</strong> (<a href="https://portfolio-kappa-rosy-svalg3fhns.vercel.app/" target="_blank" rel="noopener noreferrer">Live on Vercel ↗</a>) with semantic HTML5, distinct CSS section themes, Vanilla JS, Lenis, GSAP, an interactive CLI, and this multilingual voice chatbot.<br>• <a href="portfolio.html">Read architecture breakdown ↗</a>`],
      hi: [`मैंने <strong>My Portfolio</strong> (<a href="https://portfolio-kappa-rosy-svalg3fhns.vercel.app/" target="_blank" rel="noopener noreferrer">Vercel पर लाइव ↗</a>) HTML5, CSS3, Vanilla JS, Lenis, GSAP, इंटरैक्टिव CLI और इस बहुभाषी वॉइस चैटबॉट के साथ बनाया है।<br>• <a href="portfolio.html">विस्तार से देखें ↗</a>`],
      hinglish: [`Maine <strong>My Portfolio</strong> (<a href="https://portfolio-kappa-rosy-svalg3fhns.vercel.app/" target="_blank" rel="noopener noreferrer">Vercel pe live ↗</a>) HTML5, CSS3, Vanilla JS, Lenis, GSAP, interactive CLI aur is multilingual voice chatbot ke saath banaya hai.<br>• <a href="portfolio.html">Architecture dekhein ↗</a>`],
      bho: [`हम <strong>My Portfolio</strong> (<a href="https://portfolio-kappa-rosy-svalg3fhns.vercel.app/" target="_blank" rel="noopener noreferrer">Vercel पर लाइव ↗</a>) HTML5, CSS3, Vanilla JS, Lenis, GSAP आ ई बहुभाषी चैटबॉट के साथ बनवलीं।<br>• <a href="portfolio.html">पूरा विवरण देखीं ↗</a>`]
    },
    workflow: {
      en: [`Here's how my projects work end-to-end:<br>• <strong>Python-Scripts:</strong> Legacy script → pure functions + mocked I/O → <code>pytest</code> &amp; <code>check.py</code> (<code>FORCE_WRONG=1</code>) → Verified PR<br>• <strong>Perplexity Explorer:</strong> Sentence input → token probabilities → live Surprise &amp; Perplexity calculation<br>• <strong>Futurix:</strong> React UI → <code>POST /api/simulation</code> (FastAPI) → Ollama <code>gemma3:1b</code> → career guidance`],
      hi: [`मेरे प्रोजेक्ट्स का वर्कफ़्लो:<br>• <strong>Python-Scripts:</strong> प्योर फ़ंक्शंस + मॉक I/O → <code>pytest</code> और <code>check.py</code> → सत्यापित PR<br>• <strong>Perplexity Explorer:</strong> वाक्य इनपुट → टोकन प्रोबेबिलिटी → लाइव Perplexity गणना<br>• <strong>Futurix:</strong> React UI → FastAPI API → Ollama <code>gemma3:1b</code> → करियर गाइडेंस`],
      hinglish: [`Mere projects ka workflow simple hai:<br>• <strong>Python-Scripts:</strong> Pure functions + stubbed I/O → <code>pytest</code> &amp; <code>check.py</code> → Verified PR<br>• <strong>Perplexity Explorer:</strong> Sentence → token probabilities → live Perplexity output<br>• <strong>Futurix:</strong> React UI → FastAPI <code>/api/simulation</code> → Ollama <code>gemma3:1b</code> → career guidance`],
      bho: [`हमार प्रोजेक्ट्स के वर्कफ़्लो अइसन बा:<br>• <strong>Python-Scripts:</strong> Pure functions + mocked I/O → <code>pytest</code> &amp; <code>check.py</code> → Verified PR<br>• <strong>Perplexity Explorer:</strong> Sentence → token probability → लाइव Perplexity<br>• <strong>Futurix:</strong> React UI → FastAPI → Ollama <code>gemma3:1b</code> → करियर गाइडेंस`]
    },
    skills: {
      en: [
        `My core skills &amp; coursework:<br>• <strong>Python &amp; C:</strong> C fundamentals, Python <code>if-elif-else</code>, nested conditions, <code>for</code>/<code>while</code> &amp; nested loops, pattern printing, functions, recursion, lists &amp; strings<br>• <strong>AI &amp; ML:</strong> Coding 1.0/2.0, Turing &amp; Hinton, Attention, Tokens &amp; Embeddings, Scaling Laws, Pre-Training/Fine-Tuning, Perplexity, Supervised &amp; Unsupervised ML<br>• <strong>Tools &amp; Web:</strong> VS Code, Zsh, Bash, Git, pytest, React, Vite, FastAPI, Ollama`
      ],
      hi: [
        `मेरी मुख्य स्किल्स:<br>• <strong>Python &amp; C:</strong> C लैंग्वेज, Python में <code>if-elif-else</code>, नेस्टेड कंडीशन, <code>for</code>/<code>while</code> लूप, पैटर्न प्रिंटिंग, फ़ंक्शन, रिकर्शन, लिस्ट और स्ट्रिंग्स<br>• <strong>AI &amp; ML:</strong> Attention, Tokens, Embeddings, Scaling Laws, Pre-Training, Fine-Tuning, Perplexity, Supervised &amp; Unsupervised ML<br>• <strong>टूल्स:</strong> VS Code, Git, Unix CLI, pytest, React, FastAPI, Ollama`
      ],
      hinglish: [
        `Meri core skills ye hain:<br>• <strong>Python &amp; C:</strong> C basics, Python me <code>if-elif-else</code>, nested if-else, <code>for</code>/<code>while</code> &amp; nested loops, pattern printing, functions, recursion, lists &amp; strings<br>• <strong>AI &amp; ML:</strong> Coding 1.0/2.0, Attention, Tokens, Embeddings, Scaling Laws, Pre-Training/Fine-Tuning, Bigram &amp; Perplexity, Supervised/Unsupervised ML<br>• <strong>Tools:</strong> VS Code, Unix CLI, Git &amp; GitHub, pytest, React, FastAPI, Ollama`
      ],
      bho: [
        `हमार मुख्य स्किल्स ई बा:<br>• <strong>Python आ C:</strong> C लैंग्वेज, Python में <code>if-elif-else</code>, नेस्टेड कंडीशन, <code>for</code>/<code>while</code> लूप, पैटर्न प्रिंटिंग, फ़ंक्शन, रिकर्शन, लिस्ट आ स्ट्रिंग्स<br>• <strong>AI आ ML:</strong> Attention, Tokens, Embeddings, Scaling Laws, Pre-Training, Fine-Tuning, Perplexity, Supervised &amp; Unsupervised ML<br>• <strong>टूल्स:</strong> VS Code, Unix CLI, Git, pytest, React, FastAPI, Ollama`
      ],
      mr: [`माझी कौशल्ये: <strong>Python व C</strong> (loops, pattern printing, functions, recursion, lists, strings), <strong>AI &amp; ML</strong> (Attention, Tokens, Embeddings, Scaling Laws, Supervised/Unsupervised ML), आणि <strong>VS Code, Git, pytest, React, FastAPI</strong>.`],
      bn: [`আমার দক্ষতা: <strong>Python ও C</strong> (loops, pattern printing, functions, recursion, lists, strings), <strong>AI &amp; ML</strong> (Attention, Tokens, Embeddings, Scaling Laws), এবং <strong>VS Code, Git, pytest, React, FastAPI</strong>।`],
      ta: [`எனது திறன்கள்: <strong>Python &amp; C</strong> (loops, pattern printing, functions, recursion, lists, strings), <strong>AI &amp; ML</strong> (Attention, Tokens, Embeddings, Scaling Laws), மற்றும் <strong>VS Code, Git, pytest, React, FastAPI</strong>.`],
      te: [`నా నైపుణ్యాలు: <strong>Python &amp; C</strong> (loops, pattern printing, functions, recursion, lists, strings), <strong>AI &amp; ML</strong> (Attention, Tokens, Embeddings, Scaling Laws), మరియు <strong>VS Code, Git, pytest, React, FastAPI</strong>.`],
      gu: [`મારી કુશળતા: <strong>Python અને C</strong> (loops, pattern printing, functions, recursion, lists, strings), <strong>AI &amp; ML</strong> (Attention, Tokens, Embeddings, Scaling Laws), અને <strong>VS Code, Git, pytest, React, FastAPI</strong>.`],
      kn: [`ನನ್ನ ಕೌಶಲ್ಯಗಳು: <strong>Python ಮತ್ತು C</strong> (loops, pattern printing, functions, recursion, lists, strings), <strong>AI &amp; ML</strong> (Attention, Tokens, Embeddings, Scaling Laws), ಮತ್ತು <strong>VS Code, Git, pytest, React, FastAPI</strong>.`],
      pa: [`ਮੇਰੇ ਹੁਨਰ: <strong>Python ਅਤੇ C</strong> (loops, pattern printing, functions, recursion, lists, strings), <strong>AI &amp; ML</strong> (Attention, Tokens, Embeddings, Scaling Laws), ਅਤੇ <strong>VS Code, Git, pytest, React, FastAPI</strong>।`]
    },
    certificates: {
      en: [
        `Here are my verified <strong>Certificates &amp; Achievements</strong>:<br>• <strong>Hacktoberfest '26 — Certificate of Achievement</strong> (MLH + DEV • NST SDC) — <a href="assets/hacktoberfest-26-certificate.pdf" target="_blank" rel="noopener noreferrer">View PDF ↗</a><br>• <strong>Miles for Smiles — 5K Run</strong> (NST × ADYPU, 5 Sept 2026) — <a href="assets/miles-for-smiles-5k.jpg" target="_blank" rel="noopener noreferrer">View Image ↗</a><br>• <strong>KLYTH Money Champion 2026 — The Builder</strong> (Score: 81/100) — <a href="assets/klyth-money-champion-2026.jpg" target="_blank" rel="noopener noreferrer">View Image ↗</a>`
      ],
      hi: [
        `मेरे सर्टिफिकेट्स और उपलब्धियाँ:<br>• <strong>Hacktoberfest '26 — Certificate of Achievement</strong> — <a href="assets/hacktoberfest-26-certificate.pdf" target="_blank" rel="noopener noreferrer">PDF देखें ↗</a><br>• <strong>Miles for Smiles — 5K Run</strong> (5 सितम्बर 2026) — <a href="assets/miles-for-smiles-5k.jpg" target="_blank" rel="noopener noreferrer">इमेज देखें ↗</a><br>• <strong>KLYTH Money Champion 2026 — The Builder</strong> (81/100) — <a href="assets/klyth-money-champion-2026.jpg" target="_blank" rel="noopener noreferrer">इमेज देखें ↗</a>`
      ],
      hinglish: [
        `Mere verified certificates &amp; achievements:<br>• <strong>Hacktoberfest '26 — Certificate of Achievement</strong> — <a href="assets/hacktoberfest-26-certificate.pdf" target="_blank" rel="noopener noreferrer">PDF dekhein ↗</a><br>• <strong>Miles for Smiles — 5K Run</strong> (5 Sept 2026) — <a href="assets/miles-for-smiles-5k.jpg" target="_blank" rel="noopener noreferrer">Image dekhein ↗</a><br>• <strong>KLYTH Money Champion 2026 — The Builder</strong> (81/100) — <a href="assets/klyth-money-champion-2026.jpg" target="_blank" rel="noopener noreferrer">Image dekhein ↗</a>`
      ],
      bho: [
        `हमार सर्टिफिकेट आ उपलब्धि:<br>• <strong>Hacktoberfest '26 — Certificate of Achievement</strong> — <a href="assets/hacktoberfest-26-certificate.pdf" target="_blank" rel="noopener noreferrer">PDF देखीं ↗</a><br>• <strong>Miles for Smiles — 5K Run</strong> (5 सितम्बर 2026) — <a href="assets/miles-for-smiles-5k.jpg" target="_blank" rel="noopener noreferrer">फोटो देखीं ↗</a><br>• <strong>KLYTH Money Champion 2026 — The Builder</strong> (81/100) — <a href="assets/klyth-money-champion-2026.jpg" target="_blank" rel="noopener noreferrer">फोटो देखीं ↗</a>`
      ]
    },
    contact: {
      en: [
        `I'd love to connect! Reach me directly here:<br>• <strong>Email:</strong> <a href="mailto:niteshh.kumar@icloud.com">niteshh.kumar@icloud.com</a><br>• <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/nitesh-kumar-7b1071380/" target="_blank" rel="noopener noreferrer">linkedin.com/in/nitesh-kumar-7b1071380 ↗</a><br>• <strong>GitHub:</strong> <a href="https://github.com/nitteshx" target="_blank" rel="noopener noreferrer">github.com/nitteshx ↗</a><br><button type="button" class="ai-inline-btn" data-ai-book>📅 Book an Appointment</button>`,
        `Always open to open-source, hackathons, and tech chats! Email <a href="mailto:niteshh.kumar@icloud.com">niteshh.kumar@icloud.com</a> or book a slot directly:<br><button type="button" class="ai-inline-btn" data-ai-book>📅 Book a Call</button>`
      ],
      hi: [
        `मुझसे जुड़ने के लिए:<br>• <strong>ईमेल:</strong> <a href="mailto:niteshh.kumar@icloud.com">niteshh.kumar@icloud.com</a><br>• <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/nitesh-kumar-7b1071380/" target="_blank" rel="noopener noreferrer">LinkedIn प्रोफ़ाइल ↗</a><br>• <strong>GitHub:</strong> <a href="https://github.com/nitteshx" target="_blank" rel="noopener noreferrer">github.com/nitteshx ↗</a><br><button type="button" class="ai-inline-btn" data-ai-book>📅 अपॉइंटमेंट बुक करें</button>`
      ],
      hinglish: [
        `Mujhse connect karne ke liye aap yahan reach out kar sakte ho:<br>• <strong>Email:</strong> <a href="mailto:niteshh.kumar@icloud.com">niteshh.kumar@icloud.com</a><br>• <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/nitesh-kumar-7b1071380/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><br>• <strong>GitHub:</strong> <a href="https://github.com/nitteshx" target="_blank" rel="noopener noreferrer">github.com/nitteshx ↗</a><br><button type="button" class="ai-inline-btn" data-ai-book>📅 Direct Book Karein</button>`
      ],
      bho: [
        `हमरा से जुड़े खातिर ई माध्यम बा:<br>• <strong>ईमेल:</strong> <a href="mailto:niteshh.kumar@icloud.com">niteshh.kumar@icloud.com</a><br>• <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/nitesh-kumar-7b1071380/" target="_blank" rel="noopener noreferrer">LinkedIn प्रोफ़ाइल ↗</a><br>• <strong>GitHub:</strong> <a href="https://github.com/nitteshx" target="_blank" rel="noopener noreferrer">github.com/nitteshx ↗</a><br><button type="button" class="ai-inline-btn" data-ai-book>📅 सीधे बुक करीं</button>`
      ],
      mr: [`माझ्याशी संपर्क साधण्यासाठी: <a href="mailto:niteshh.kumar@icloud.com">niteshh.kumar@icloud.com</a> • <a href="https://www.linkedin.com/in/nitesh-kumar-7b1071380/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a> • <a href="https://github.com/nitteshx" target="_blank" rel="noopener noreferrer">GitHub ↗</a><br><button type="button" class="ai-inline-btn" data-ai-book>📅 अपॉइंटमेंट बुक करा</button>`],
      bn: [`যোগাযোগ করুন: <a href="mailto:niteshh.kumar@icloud.com">niteshh.kumar@icloud.com</a> • <a href="https://www.linkedin.com/in/nitesh-kumar-7b1071380/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a> • <a href="https://github.com/nitteshx" target="_blank" rel="noopener noreferrer">GitHub ↗</a><br><button type="button" class="ai-inline-btn" data-ai-book>📅 অ্যাপয়েন্টমেন্ট বুক করুন</button>`],
      ta: [`தொடர்பு கொள்ள: <a href="mailto:niteshh.kumar@icloud.com">niteshh.kumar@icloud.com</a> • <a href="https://www.linkedin.com/in/nitesh-kumar-7b1071380/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a> • <a href="https://github.com/nitteshx" target="_blank" rel="noopener noreferrer">GitHub ↗</a><br><button type="button" class="ai-inline-btn" data-ai-book>📅 நேரம் பதிவு செய்க</button>`],
      te: [`సంప్రదించడానికి: <a href="mailto:niteshh.kumar@icloud.com">niteshh.kumar@icloud.com</a> • <a href="https://www.linkedin.com/in/nitesh-kumar-7b1071380/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a> • <a href="https://github.com/nitteshx" target="_blank" rel="noopener noreferrer">GitHub ↗</a><br><button type="button" class="ai-inline-btn" data-ai-book>📅 అపాయింట్‌మెంట్ బుక్ చేయండి</button>`],
      gu: [`સંપર્ક માટે: <a href="mailto:niteshh.kumar@icloud.com">niteshh.kumar@icloud.com</a> • <a href="https://www.linkedin.com/in/nitesh-kumar-7b1071380/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a> • <a href="https://github.com/nitteshx" target="_blank" rel="noopener noreferrer">GitHub ↗</a><br><button type="button" class="ai-inline-btn" data-ai-book>📅 અપોઇન્ટમેન્ટ બુક કરો</button>`],
      kn: [`ಸಂಪರ್ಕಿಸಲು: <a href="mailto:niteshh.kumar@icloud.com">niteshh.kumar@icloud.com</a> • <a href="https://www.linkedin.com/in/nitesh-kumar-7b1071380/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a> • <a href="https://github.com/nitteshx" target="_blank" rel="noopener noreferrer">GitHub ↗</a><br><button type="button" class="ai-inline-btn" data-ai-book>📅 ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬುಕ್ ಮಾಡಿ</button>`],
      pa: [`ਸੰਪਰਕ ਕਰਨ ਲਈ: <a href="mailto:niteshh.kumar@icloud.com">niteshh.kumar@icloud.com</a> • <a href="https://www.linkedin.com/in/nitesh-kumar-7b1071380/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a> • <a href="https://github.com/nitteshx" target="_blank" rel="noopener noreferrer">GitHub ↗</a><br><button type="button" class="ai-inline-btn" data-ai-book>📅 ਮੁਲਾਕਾਤ ਬੁੱਕ ਕਰੋ</button>`]
    },
    joke: {
      en: [
        `Why did the car apply for a job? Because it wanted to shift its career into high gear! 🚗😄`,
        `Why do Python programmers prefer dark mode? Because light attracts bugs! 😄🐛`,
        `My code doesn't have bugs — it just develops unexpected, undocumented features. 😅`,
        `Why couldn't the bicycle stand up by itself? Because it was two-tired! 🚲😂`,
        `A SQL query walks into a bar, walks up to two tables, and asks: "Can I join you?" 🍻`
      ],
      hi: [
        `कार ने नौकरी के लिए आवेदन क्यों किया? क्योंकि वह अपने करियर को टॉप गियर में ले जाना चाहती थी! 🚗😄`,
        `पायथन प्रोग्रामर्स को डार्क मोड क्यों पसंद होता है? क्योंकि लाइट में कीड़े (bugs) आ जाते हैं! 😄🐛`,
        `साइकिल खुद क्यों नहीं खड़ी हो पाती? क्योंकि वो two-tired (बहुत थकी हुई) होती है! 🚲😂`,
        `मेरा कोड कभी गलत नहीं होता — बस कभी-कभी बिना डॉक्यूमेंटेशन वाले सरप्राइज़ फ़ीचर्स दिखा देता है! 😅`
      ],
      hinglish: [
        `Ek car ne interview kyun diya? Kyunki wo apna career top gear me shift karna chahti thi! 🚗😄`,
        `Python programmers dark mode kyun pasand karte hain? Kyunki light me bugs aa jaate hain! 😄🐛`,
        `Cycle khud kyun nahi khadi ho paati? Kyunki wo two-tired hoti hai! 🚲😂`,
        `Mera code bug-free nahi hota, bas kabhi-kabhi undocumented surprise features dikha deta hai! 😅`,
        `Ek programmer grocery lene gaya — wife ne kaha "1 bread laana, aur agar ande dikhein to 6 le aana." Wo 6 bread le aaya! 🥚🍞😄`
      ],
      bho: [
        `एक गाड़ी इंटरव्यू देवे काहे गइल? काहे कि ऊ आपन करियर टॉप गियर में डाले के चाहत रहे! 🚗😄`,
        `पायथन प्रोग्रामर लोग डार्क मोड काहे पसंद करेला? काहे कि लाइट में कीड़ा (bugs) आ जाला! 😄🐛`,
        `साइकिल अपने आप खड़ा काहे ना हो पावे? काहे कि ऊ two-tired (थकल) रहेला! 🚲😂`
      ]
    },
    compliment: {
      en: [`Thank you so much! Really appreciate that 🙌 What caught your eye — my projects, design, or Python work?`],
      hi: [`बहुत-बहुत धन्यवाद! 🙌 आपको सबसे अच्छा क्या लगा — मेरे प्रोजेक्ट्स, डिज़ाइन या Python काम?`],
      hinglish: [`Thank you yaar! 🙌 Bahut accha laga sunke — projects pasand aaye ya portfolio design?`],
      bho: [`बहुत-बहुत धन्यवाद! 🙌 रउआ के का सबसे बढ़िया लागल — हमार प्रोजेक्ट्स, डिज़ाइन कि Python काम?`]
    },
    "how-are-you": {
      en: [`I'm doing great, thanks for asking! 😄 Building Python tools, exploring AI/ML, and studying at NST × ADYPU Pune. How can I help you today?`],
      hi: [`मैं बिल्कुल बढ़िया हूँ, पूछने के लिए धन्यवाद! 😄 अभी AI/ML सीख रहा हूँ और नए प्रोजेक्ट्स बना रहा हूँ। बताइए, मैं आपकी क्या मदद कर सकता हूँ?`],
      hinglish: [`Main ekdum badhiya hoon, shukriya! 😄 Abhi AI/ML aur Python projects pe kaam chal raha hai. Batao, kya jaanna hai?`],
      bho: [`हम एकदम बढ़िया बानी, पूछे खातिर धन्यवाद! 😄 अभी Python आ AI/ML पर काम चलत बा। बताईं, रउआ का जाने के चाहत बानी?`]
    },
    thanks: {
      en: [`You're very welcome! 😊 Reach out anytime at <a href="mailto:niteshh.kumar@icloud.com">niteshh.kumar@icloud.com</a>.`],
      hi: [`आपका स्वागत है! 😊 कभी भी जुड़ना हो तो <a href="mailto:niteshh.kumar@icloud.com">niteshh.kumar@icloud.com</a> पर मेल कर सकते हैं।`],
      hinglish: [`Welcome! 😊 Kabhi bhi connect karna ho to <a href="mailto:niteshh.kumar@icloud.com">niteshh.kumar@icloud.com</a> par message kar dena.`],
      bho: [`रउआ के स्वागत बा! 😊 कबहूँ जुड़े के होखे त <a href="mailto:niteshh.kumar@icloud.com">niteshh.kumar@icloud.com</a> पर मेल कर दीं।`]
    },
    goodbye: {
      en: [`Catch you later! 👋 Feel free to connect on <a href="https://github.com/nitteshx" target="_blank" rel="noopener noreferrer">GitHub ↗</a> or <a href="https://www.linkedin.com/in/nitesh-kumar-7b1071380/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>.`],
      hi: [`फिर मिलते हैं! 👋 <a href="https://github.com/nitteshx" target="_blank" rel="noopener noreferrer">GitHub ↗</a> और <a href="https://www.linkedin.com/in/nitesh-kumar-7b1071380/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a> पर जुड़े रहें।`],
      hinglish: [`Chalo phir milte hain! 👋 <a href="https://github.com/nitteshx" target="_blank" rel="noopener noreferrer">GitHub ↗</a> ya <a href="https://www.linkedin.com/in/nitesh-kumar-7b1071380/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a> pe connect zaroor karna.`],
      bho: [`फेर भेंट होई! 👋 <a href="https://github.com/nitteshx" target="_blank" rel="noopener noreferrer">GitHub ↗</a> आ <a href="https://www.linkedin.com/in/nitesh-kumar-7b1071380/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a> पर जुड़ल रहीं।`]
    },
    "daily-care": {
      en: [`Take a short break from the screen, drink a glass of water, and rest your eyes for 10–15 minutes 😊 If the pain persists, please consult a doctor.`],
      hi: [`थोड़ी देर स्क्रीन से ब्रेक लें, एक गिलास पानी पिएं और 10–15 मिनट आराम करें 😊 अगर दर्द ज़्यादा हो तो डॉक्टर से ज़रूर सलाह लें।`],
      hinglish: [`Thodi der screen se break lo, ek glass paani piyo aur 10–15 minute aankhein band karke rest karo 😊 Agar dard zyada ho to doctor ko zaroor dikhana.`],
      bho: [`थोड़ा देर स्क्रीन से ब्रेक लीं, एक गिलास पानी पीं आ 10–15 मिनट आराम करीं 😊 जदि दर्द ज़्यादा होखे त डॉक्टर के ज़रूर देखाईं।`]
    },
    "coding-advice": {
      en: [`Best way to level up in coding: start with fundamentals (<code>if-else</code>, loops, functions, lists), write small programs daily, and test your code with <code>pytest</code> &amp; Git. That's exactly how I built my <a href="python-scripts.html">Python-Scripts</a> work!`],
      hi: [`कोडिंग सीखने का सबसे अच्छा तरीका है: बेसिक्स (<code>if-else</code>, लूप्स, फ़ंक्शन, लिस्ट) मज़बूत करें, रोज़ छोटे प्रोग्राम लिखें और <code>pytest</code> व Git के साथ प्रैक्टिस करें।`],
      hinglish: [`Coding seekhne ka best tarika hai: pehle basics (<code>if-else</code>, loops, functions, lists) strong karo, roz chhote programs likho aur Git + <code>pytest</code> use karo. Maine bhi <a href="python-scripts.html">Python-Scripts</a> me aise hi practice ki hai!`],
      bho: [`कोडिंग सीखे के सबसे बढ़िया तरीका बा: पहिले बेसिक्स (<code>if-else</code>, लूप्स, फ़ंक्शन, लिस्ट) मज़बूत करीं, रोज़ छोट-छोट प्रोग्राम लिखीं आ <code>pytest</code> आ Git के अभ्यास करीं।`]
    }
  };

  function localized(topicId, lang) {
    const entry = i18n[topicId];
    if (!entry) return null;
    const list = entry[lang] || entry.en;
    return pickVariant(`${topicId}:${lang}`, list);
  }

  const topicMatchers = [
    {
      id: "workflow",
      ascii: /\b(workflow|work flow|how it works|architecture)\b/i,
      unicode: ["वर्कफ़्लो", "कैसे काम"]
    },
    {
      id: "futurix",
      ascii: /\b(futurix|career simulator|gemma|gemma3|ollama|fastapi|simulator)\b/i,
      unicode: ["फ्यूचरिक्स", "करियर सिम्युलेटर"]
    },
    {
      id: "python-scripts",
      ascii: /\b(python-scripts|python scripts|s-ai|sai|verification|mutation|property-based|pytest|check\.py|pull request|prs)\b/i,
      unicode: ["पायथन स्क्रिप्ट्स", "पायथन-स्क्रिप्ट्स"]
    },
    {
      id: "perplexity-project",
      ascii: /\b(perplexity explorer|perplexity|token probability|surprising word)\b/i,
      unicode: ["परप्लेक्सिटी"]
    },
    {
      id: "portfolio",
      ascii: /\b(my portfolio|this portfolio|portfolio|vercel|lenis|gsap|room theme|website|web site|kaise banayi|kaise banaya|banai hai|banayi hai)\b/i,
      unicode: ["पोर्टफोलियो", "वेबसाइट"]
    },
    {
      id: "contact",
      ascii: /\b(connect|contact|reach|email|e-mail|mail|linkedin|github|hire|collaborate|internship|intern|freelance|book|call|meeting|appointment|schedule|available|kaise connect|kaise contact|kaise mil|baat karni|milna)\b/i,
      unicode: ["संपर्क", "ईमेल", "कॉल", "बुक", "बात", "मिलना", "যোগাযোগ", "தொடர்பு", "సంప్రదించ", "સંપર્ક", "ಸಂಪರ್ಕ", "ਸੰਪਰਕ"]
    },
    {
      id: "projects",
      ascii: /\b(project|projects|work|built|favorite|best|banaya|kaam)\b/i,
      unicode: ["प्रोजेक्ट", "प्रोजेक्ट्स", "प्रकल्प", "প্রজেক্ট", "திட்டங்கள்", "ప్రాజెక్ట్స్", "પ્રોજેક્ટ", "ಪ್ರಾಜೆಕ್ಟ್", "ਪ੍ਰੋਜੈਕਟ", "काम", "बनाया"]
    },
    {
      id: "certificates",
      ascii: /\b(certificate|certificates|achievement|achievements|award|awards|hacktoberfest|miles for smiles|5k|marathon|klyth|money champion)\b/i,
      unicode: ["सर्टिफिकेट", "प्रमाणपत्र", "उपलब्धि", "अवॉर्ड", "সার্টিফিকেট", "சான்றிதழ்", "సర్టిఫికెట్", "પ્રમાણપત્ર", "ಪ್ರಮಾಣಪತ್ರ", "ਸਰਟੀਫਿਕੇਟ"]
    },
    {
      id: "skills",
      ascii: /\b(skill|skills|tech stack|stack|technology|technologies|language|languages|python|c|react|linux|git|recursion|loop|loops|list|lists|string|strings|pattern|attention|tokens|embeddings|ml|aata|sikha)\b/i,
      unicode: ["स्किल", "स्किल्स", "कौशल", "कौशल्ये", "दक्षতা", "திறன்", "నైపుణ్య", "કુશળતા", "ಕೌಶಲ್ಯ", "ਹੁਨਰ", "आता"]
    },
    {
      id: "about",
      ascii: /\b(about (you|yourself|nitesh|me|him)|^about$|who are you|who is|who's|introduce|bio|background|college|education|nst|adypu|newton school|pune|student|study|degree|btech|cohort|open source|opensource|padhai|padhta|kaun|kahan|tum|aap)\b/i,
      unicode: ["नीतेश", "कॉलेज", "पढ़ाई", "पढ़ते", "पुणे", "कौन", "कहाँ", "तुम", "आप", "माहिती", "শিক্ষা", "கல்லூரி", "కళాశాల", "કોલેજ", "ಕಾಲೇಜು", "ਕਾਲਜ"]
    },
    {
      id: "joke",
      ascii: /\b(joke|jokes|funny|laugh|humor|meme|hasao|chutkula|entertain)\b/i,
      unicode: ["जोक", "चुटकुला", "हँसाओ", "मज़ाक", "জোক", "நகைச்சுவை", "జోక్", "જોક", "ಜೋಕ್", "ਚੁਟਕੁਲਾ"]
    },
    {
      id: "how-are-you",
      ascii: /\b(how are you|how r u|how's it going|what's up|whats up|wassup|sup|kaise ho|kya haal|ka hal ba|kaisan ba|kaise ba|ka haal)\b/i,
      unicode: ["कैसे हो", "क्या हाल", "कइसन बानी", "का हाल बा", "कसा आहेस", "কেমন আছ", "எப்படி இருக்கீங்க", "ఎలా ఉన్నారు", "કેમ છો", "ಹೇಗಿದ್ದೀರಾ", "ਕਿਵੇਂ ਹੋ"]
    },
    {
      id: "compliment",
      ascii: /\b(like|love|awesome|cool|amazing|great|nice|impressive|good|super|fan|respect|badhiya|mast|sahi|shandar)\b/i,
      unicode: ["पसंद", "अच्छा", "बढ़िया", "मस्त", "शानदार", "ভালো", "நல்ல", "బాగుంది", "સરસ", "ಚೆನ್ನಾಗಿದೆ", "ਵਧੀਆ"]
    },
    {
      id: "thanks",
      ascii: /\b(thanks|thank you|thx|ty|appreciated|dhanyawad|shukriya)\b/i,
      unicode: ["धन्यवाद", "शुक्रिया", "ধন্যবাদ", "நன்றி", "ధన్యవాదాలు", "આભાર", "ಧನ್ಯವಾದ", "ਧੰਨਵਾਦ"]
    },
    {
      id: "goodbye",
      ascii: /\b(bye|goodbye|see ya|see you|cya|alvida)\b/i,
      unicode: ["अलविदा", "बाय", "फिर मिलते"]
    },
    {
      id: "daily-care",
      ascii: /\b(headache|pain|hurt|hurts|sick|fever|tired|sleepy|stress|sar|sir|dard|dukh|thak|neend|tabiyat)\b/i,
      unicode: ["सिर", "सर", "दर्द", "दुख", "थक", "नींद", "तबीयत", "बुखार"]
    },
    {
      id: "coding-advice",
      ascii: /\b(how to learn|learn coding|coding tips|programming tips|study tips|kaise sikhe|coding kaise)\b/i,
      unicode: ["कोडिंग कैसे", "कैसे सीखें"]
    }
  ];

  function matchesTopic(matcher, q) {
    if (matcher.ascii && matcher.ascii.test(q)) return true;
    if (matcher.unicode && matcher.unicode.some((u) => q.includes(u))) return true;
    return false;
  }

  function editDistance(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 99;
    const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) dp[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
        );
      }
    }
    return dp[a.length][b.length];
  }

  const fuzzyKeywords = {
    projects: "projects", project: "projects", projcts: "projects",
    skills: "skills", skill: "skills", skils: "skills",
    futurix: "futurix", futrix: "futurix",
    portfolio: "portfolio", protfolio: "portfolio",
    perplexity: "perplexity-project",
    contact: "contact", contct: "contact", connect: "contact",
    certificates: "certificates", certificate: "certificates", achivement: "certificates",
    joke: "joke", jokes: "joke", funny: "joke",
    about: "about"
  };

  function getReply(question) {
    const q = question.trim();
    const lang = detectLang(q);

    // Quick safe arithmetic evaluation (e.g. "25 * 4" or "what is 12 + 38")
    const mathMatch = q.match(/^\s*(?:what is|calculate|calc|kitna hota hai)?\s*(-?\d+(?:\.\d+)?)\s*([+\-*/])\s*(-?\d+(?:\.\d+)?)\s*\??\s*$/i);
    if (mathMatch) {
      const a = Number(mathMatch[1]);
      const op = mathMatch[2];
      const b = Number(mathMatch[3]);
      let ans = null;
      if (op === "+") ans = a + b;
      else if (op === "-") ans = a - b;
      else if (op === "*") ans = a * b;
      else if (op === "/" && b !== 0) ans = Number((a / b).toFixed(4));
      if (ans !== null) return `<code>${a} ${op} ${b} = ${ans}</code>`;
    }

    const matched = topicMatchers.filter((m) => matchesTopic(m, q));

    if (matched.length > 0) {
      lastTopic = matched[0].id;
      return matched
        .slice(0, 2)
        .map((m) => (m.reply ? m.reply() : localized(m.id, lang)))
        .join(`<hr style="border:none;border-top:1px solid rgba(15,23,42,0.08);margin:0.65rem 0;">`);
    }

    const words = q.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length >= 4);
    for (const w of words) {
      for (const [kw, topicId] of Object.entries(fuzzyKeywords)) {
        if (editDistance(w, kw) <= 1) {
          lastTopic = topicId;
          const m = topicMatchers.find((t) => t.id === topicId);
          return m && m.reply ? m.reply() : localized(topicId, lang);
        }
      }
    }

    if (lastTopic && /\b(more|details|explain|elaborate|another|one more|next|ek aur|aur sunao|doosra|aur batao)\b/i.test(q) && q.split(/\s+/).length <= 6) {
      if (lastTopic === "joke") return localized("joke", lang);
      const m = topicMatchers.find((t) => t.id === lastTopic);
      if (m) return m.reply ? m.reply() : localized(lastTopic, lang);
    }

    if (/^(hi|hello|hey|namaste|hii|hola|good morning|good evening)\b/i.test(q) || /^(नमस्ते|नमस्कार|হ্যালো|வணக்கம்|నమస్కారం|નમસ્તે|ನಮಸ್ಕಾರ|ਸਤ ਸ੍ਰੀ ਅਕਾਲ)/.test(q)) {
      return localized("about", lang);
    }

    const fallbacks = {
      hi: `मुझे ठीक से समझ नहीं आया — शायद वॉइस साफ़ नहीं आई। आप मुझसे मेरे <strong>प्रोजेक्ट्स</strong>, <strong>स्किल्स</strong>, <strong>NST × ADYPU पढ़ाई</strong>, <strong>सर्टिफिकेट्स</strong> या <strong>संपर्क</strong> के बारे में पूछ सकते हैं।`,
      hinglish: `Lagta hai aap kuch aur keh rahe the (ya voice clear nahi aayi) 😅 Main Nitesh ke <strong>projects</strong>, <strong>skills</strong>, <strong>NST × ADYPU education</strong>, <strong>certificates</strong> aur <strong>contact</strong> ke baare me sab bata sakta hoon — ek baar phir puchiye!`,
      bho: `माफ़ करीं, ठीक से समझ ना आइल — रउआ हमरा से <strong>प्रोजेक्ट्स</strong>, <strong>स्किल्स</strong>, <strong>NST × ADYPU पढ़ाई</strong>, <strong>सर्टिफिकेट्स</strong> भा <strong>संपर्क</strong> के बारे में पूछ सकेनी!`,
      en: `I didn't quite catch that — if you used voice, please try speaking a bit closer to the mic, or ask me about my <strong>projects</strong> (<a href="python-scripts.html">Python-Scripts</a>, <a href="https://github.com/nitteshx/Perplexity" target="_blank" rel="noopener noreferrer">Perplexity Explorer ↗</a>, <a href="portfolio.html">My Portfolio</a>, <a href="futurix.html">Futurix</a>), <strong>skills</strong>, <strong>certificates</strong>, or <button type="button" class="ai-inline-btn" data-ai-book>📅 Book an Appointment</button>.`
    };
    return fallbacks[lang] || fallbacks.en;
  }

  function appendMessage(html, sender) {
    const msg = document.createElement("div");
    msg.className = `ai-msg ai-msg--${sender}`;
    msg.innerHTML = html;
    messagesEl.appendChild(msg);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function ensureGreeting() {
    if (messagesEl.children.length === 0) {
      appendMessage(
        `Hey! 👋 I'm <strong>Nitesh's AI assistant</strong>. Ask me anything — about Nitesh, coding, studies or general doubts — by typing or using the <strong>🎤 Mic</strong> in English, हिन्दी, Hinglish, or regional languages!`,
        "bot"
      );
    }
  }

  function openChat() {
    ensureGreeting();
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    if (typeof lenis !== "undefined" && lenis) lenis.stop();
    setTimeout(() => input.focus(), 60);
  }

  function closeChat() {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    if (typeof lenis !== "undefined" && lenis) lenis.start();
  }

  /* ---------- LLM brain (calls /api/chat), old rule-based bot = offline fallback ---------- */
  const AI_ENDPOINT = "/api/chat";
  const chatHistory = [];
  let aiBusy = false;

  function escapeText(t) {
    return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  // Tiny, safe markdown: ```code```, `code`, **bold**, links, line breaks
  function formatAiText(text) {
    let h = escapeText(text);
    h = h.replace(/```[\w-]*\n?([\s\S]*?)```/g, (_, c) => `<pre style="white-space:pre-wrap"><code>${c.trim()}</code></pre>`);
    h = h.replace(/`([^`\n]+)`/g, "<code>$1</code>");
    h = h.replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>");
    h = h.replace(/(https?:\/\/[^\s<)"']+[^\s<).,;:!?"'])/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1 ↗</a>');
    return h
      .split(/(<pre[\s\S]*?<\/pre>)/)
      .map((part, i) => (i % 2 ? part : part.replace(/\n/g, "<br>")))
      .join("");
  }

  async function askAi() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);
    try {
      const res = await fetch(AI_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: chatHistory.slice(-10),
          lang: langSelect ? langSelect.value : "auto"
        }),
        signal: controller.signal
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      if (!data || typeof data.reply !== "string" || !data.reply.trim()) throw new Error("Empty reply");
      return data.reply;
    } finally {
      clearTimeout(timer);
    }
  }

  async function handleQuestion(raw) {
    const text = raw.trim();
    if (!text || aiBusy) return;
    aiBusy = true;
    appendMessage(escapeHtml(text), "user");
    chatHistory.push({ role: "user", content: text.slice(0, 1000) });

    const typing = document.createElement("div");
    typing.className = "ai-msg ai-msg--bot ai-typing";
    typing.textContent = "Thinking...";
    messagesEl.appendChild(typing);
    messagesEl.scrollTop = messagesEl.scrollHeight;

    try {
      const answer = await askAi();
      chatHistory.push({ role: "assistant", content: answer });
      typing.remove();
      appendMessage(formatAiText(answer), "bot");
    } catch (err) {
      // API down / offline / opened from file:// -> use the old built-in answers
      console.warn("AI endpoint unavailable, using local replies:", err);
      chatHistory.pop();
      typing.remove();
      appendMessage(getReply(text), "bot");
    } finally {
      aiBusy = false;
    }
  }

  // Voice Input via Web Speech API
  if (voiceBtn) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      voiceBtn.addEventListener("click", () => {
        showToast("Voice input is supported in Chrome, Edge, or Safari.", "info");
      });
    } else {
      let recognition = null;
      let listening = false;
      voiceBtn.addEventListener("click", () => {
        if (listening && recognition) {
          recognition.stop();
          return;
        }
        recognition = new SpeechRec();
        const sel = langSelect ? langSelect.value : "auto";
        recognition.lang = speechLocale[sel] || "en-IN";
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {
          listening = true;
          voiceBtn.classList.add("is-listening");
        };
        recognition.onresult = (event) => {
          const transcript = event.results?.[0]?.[0]?.transcript || "";
          if (transcript.trim()) {
            input.value = transcript.trim();
            handleQuestion(transcript.trim());
            input.value = "";
          }
        };
        recognition.onerror = () => {
          showToast("Could not hear voice input. Please allow mic permission.", "info");
        };
        recognition.onend = () => {
          listening = false;
          voiceBtn.classList.remove("is-listening");
        };
        recognition.start();
      });
    }
  }

  messagesEl.addEventListener("click", (e) => {
    if (e.target.closest("[data-ai-book]")) {
      closeChat();
      document.getElementById("open-appointment-btn")?.click();
    } else if (e.target.closest("[data-ai-close]")) {
      closeChat();
    }
  });

  openBtn.addEventListener("click", (e) => {
    e.preventDefault();
    openChat();
  });

  if (closeBtn) closeBtn.addEventListener("click", closeChat);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeChat();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) closeChat();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = input.value;
    input.value = "";
    handleQuestion(val);
  });

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const q = chip.getAttribute("data-ai-q") || chip.textContent;
      handleQuestion(q);
    });
  });
}
