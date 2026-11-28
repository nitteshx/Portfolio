/**
 * Modern High-Performance Scripts — Nitesh Kumar
 * - Lenis Smooth Scroll + GSAP ScrollTrigger
 * - Animated Isometric Developer Room (Typing code, Parallax, Off-screen Pause)
 * - Interactive Appointment Booking Modal & Terminal
 */

let lenisInstance = null;

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 2. Initialize Lenis Smooth Scroll + GSAP ScrollTrigger
  initLenisAndGSAP();

  // 3. Navigation & Anchor Scroll via Lenis
  initNavigation();

  // 4. Hero Developer Room Interactive Effects (Typing, Parallax, Visibility Pause)
  initDeveloperRoom();

  // 5. Dedicated Appointment Booking Modal
  initAppointmentBooking();

  // 6. Interactive CLI Terminal
  initInteractiveTerminal();

  // 7. Contact Form Handler
  initContactForm();

  // 8. Scroll Progress Bar
  initScrollProgressBar();
});

/* ===================================================================
   1. LENIS SMOOTH SCROLL + GSAP SCROLLTRIGGER REVEALS
   =================================================================== */
function initLenisAndGSAP() {
  // Check if Lenis is available
  if (typeof Lenis !== 'undefined') {
    lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2
    });

    // Connect Lenis to GSAP ScrollTrigger if present
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);

      lenisInstance.on('scroll', ScrollTrigger.update);

      gsap.ticker.add((time) => {
        lenisInstance.raf(time * 1000);
      });

      gsap.ticker.lagSmoothing(0);

      // Section Fade + Slide-up Reveal
      initGSAPScrollAnimations();
    } else {
      // Standalone requestAnimationFrame loop for Lenis
      function raf(time) {
        lenisInstance.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }
  }
}

function initGSAPScrollAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  // Check prefers-reduced-motion
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  // Section reveals
  const sections = document.querySelectorAll('section.section');
  sections.forEach((sec) => {
    gsap.fromTo(
      sec,
      { opacity: 0, y: 35 },
      {
        opacity: 1,
        y: 0,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sec,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );

    // Stagger for cards inside this section with clearProps so CSS hover translate works cleanly
    const glassCards = sec.querySelectorAll('.glass-card, .stack-card');
    if (glassCards.length > 0) {
      gsap.fromTo(
        glassCards,
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sec,
            start: 'top 78%',
            toggleActions: 'play none none none'
          }
        }
      );
    }
  });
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

        const navOffset = -85;

        if (lenisInstance) {
          lenisInstance.scrollTo(targetEl, {
            offset: navOffset,
            duration: 1.1,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
          });
        } else {
          // Fallback if Lenis failed to load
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
   3. HERO DEVELOPER ROOM INTERACTIVITY
   =================================================================== */
function initDeveloperRoom() {
  const roomContainer = document.getElementById('developer-room');
  const heroSection = document.getElementById('hero');
  if (!roomContainer) return;

  const layers = roomContainer.querySelectorAll('.room-layer');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // A. Mouse Parallax (Layers move 5-15px based on data-depth, disabled on mobile/reduced motion)
  if (!prefersReduced && window.innerWidth >= 768) {
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    window.addEventListener('mousemove', (e) => {
      const { innerWidth, innerHeight } = window;
      mouseX = (e.clientX / innerWidth - 0.5) * 2; // -1 to 1
      mouseY = (e.clientY / innerHeight - 0.5) * 2;
    }, { passive: true });

    function renderParallax() {
      currentX += (mouseX - currentX) * 0.08;
      currentY += (mouseY - currentY) * 0.08;

      layers.forEach((layer) => {
        const depth = parseFloat(layer.getAttribute('data-depth')) || 0.08;
        // Range: 5px to 15px
        const moveX = (currentX * depth * 80).toFixed(2);
        const moveY = (currentY * depth * 60).toFixed(2);
        layer.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
      });

      requestAnimationFrame(renderParallax);
    }
    renderParallax();
  }

  // B. Auto-typing Python Code on Left Monitor (Reusing Engineer class)
  initLeftMonitorCodeTyping();

  // C. Pause animations when off-screen via IntersectionObserver
  if ('IntersectionObserver' in window && heroSection) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            roomContainer.classList.remove('animations-paused');
          } else {
            roomContainer.classList.add('animations-paused');
          }
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(heroSection);
  }
}

function initLeftMonitorCodeTyping() {
  const typingGroup = document.getElementById('svg-typing-code');
  if (!typingGroup) return;

  const lines = [
    { text: 'class Engineer:', color: '#f43f5e', x: 0, y: 0, font: '600 5.5px' },
    { text: '  def __init__(self):', color: '#38bdf8', x: 0, y: 8, font: '5px' },
    { text: '    self.name = "Nitesh"', color: '#cbd5e1', x: 0, y: 16, font: '4.8px' },
    { text: '    self.college = "NST"', color: '#cbd5e1', x: 0, y: 24, font: '4.8px' },
    { text: '    self.cohort = "2026"', color: '#cbd5e1', x: 0, y: 32, font: '4.8px' },
    { text: '    self.tools = ["Python"]', color: '#cbd5e1', x: 0, y: 40, font: '4.8px' },
    { text: '  def status(self):', color: '#38bdf8', x: 0, y: 49, font: '5px' },
    { text: '    return "Ready ✨"', color: '#34d399', x: 0, y: 57, font: '4.8px' }
  ];

  let currentLineIndex = 0;
  let currentCharIndex = 0;
  let isDeleting = false;
  let pauseCounter = 0;

  // Pre-created text elements inside SVG
  const textElements = [];
  typingGroup.innerHTML = '';

  lines.forEach((item, idx) => {
    const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    t.setAttribute('x', item.x);
    t.setAttribute('y', item.y);
    t.setAttribute('fill', item.color);
    t.setAttribute('font-family', "'JetBrains Mono', monospace");
    t.setAttribute('font-size', item.font.split(' ').pop());
    if (item.font.includes('600')) t.setAttribute('font-weight', '600');
    t.textContent = '';
    typingGroup.appendChild(t);
    textElements.push(t);
  });

  // Cursor element
  const cursor = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  cursor.setAttribute('id', 'svg-cursor');
  cursor.setAttribute('x', '0');
  cursor.setAttribute('y', '-5');
  cursor.setAttribute('width', '2.5');
  cursor.setAttribute('height', '5.5');
  cursor.setAttribute('fill', '#00f0ff');
  typingGroup.appendChild(cursor);

  function stepTyping() {
    // If animations are paused on room, skip
    const roomContainer = document.getElementById('developer-room');
    if (roomContainer && roomContainer.classList.contains('animations-paused')) {
      setTimeout(stepTyping, 200);
      return;
    }

    if (!isDeleting) {
      if (currentLineIndex < lines.length) {
        const lineData = lines[currentLineIndex];
        const fullText = lineData.text;

        if (currentCharIndex <= fullText.length) {
          textElements[currentLineIndex].textContent = fullText.slice(0, currentCharIndex);
          // Position cursor
          const charWidth = 2.8;
          cursor.setAttribute('x', lineData.x + currentCharIndex * charWidth);
          cursor.setAttribute('y', lineData.y - 4.5);
          currentCharIndex++;
          setTimeout(stepTyping, 35 + Math.random() * 40);
        } else {
          currentLineIndex++;
          currentCharIndex = 0;
          setTimeout(stepTyping, 120);
        }
      } else {
        // Finished all lines, pause before clearing
        pauseCounter++;
        if (pauseCounter > 40) { // ~3.5s pause
          isDeleting = true;
          pauseCounter = 0;
        }
        setTimeout(stepTyping, 90);
      }
    } else {
      // Clear and restart
      textElements.forEach((el) => { el.textContent = ''; });
      currentLineIndex = 0;
      currentCharIndex = 0;
      isDeleting = false;
      cursor.setAttribute('x', '0');
      cursor.setAttribute('y', '-4.5');
      setTimeout(stepTyping, 400);
    }
  }

  // Kick off after initial render
  setTimeout(stepTyping, 500);
}

/* ===================================================================
   4. DEDICATED BOOK APPOINTMENT MODAL SYSTEM
   =================================================================== */
function initAppointmentBooking() {
  const modal = document.getElementById('appointment-modal');
  const closeBtn = document.getElementById('close-modal-btn');
  const cancelBtn = document.getElementById('cancel-booking-btn');
  const triggers = document.querySelectorAll('.open-booking-trigger, #open-appointment-btn');
  const bookingForm = document.getElementById('booking-form');
  const dateInput = document.getElementById('book-date');

  // Set minimum date to today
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
    if (lenisInstance) lenisInstance.stop(); // Stop scroll when modal open
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lenisInstance) lenisInstance.start(); // Resume scroll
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

  // Handle ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      closeModal();
    }
  });

  // Booking Form Submit Handler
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
   5. INTERACTIVE CLI TERMINAL (Instant & responsive)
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
   6. CONTACT FORM DISPATCHER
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
   7. TOP PROGRESS BAR (LENIS SYNCED)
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

  if (lenisInstance) {
    lenisInstance.on('scroll', (e) => {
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
   8. TOAST SYSTEM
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
