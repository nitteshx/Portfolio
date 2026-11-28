/**
 * Portfolio Interactive Scripts — Nitesh Kumar
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 1. Ambient Particle Canvas Background
  initAmbientCanvas();

  // 2. Text Scramble Effect
  initTextScramble();

  // 3. 3D Card Perspective Tilt Effect
  init3DTilt();

  // 4. Interactive CLI Terminal Playground
  initInteractiveTerminal();

  // 5. Copy Email Action & Toast System
  initEmailCopy();

  // 6. Direct Contact Form Dispatcher
  initContactForm();

  // 7. Clickable Words Handler
  initClickableWords();

  // 8. Navigation & Smooth Scroll (Desktop & Mobile)
  initNavigation();

  // 9. Scroll-Driven Reveal & Landing Effects
  initScrollAnimations();

  // 10. Magnetic Physics Elements
  initMagneticElements();
});

/* ===================================================================
   1. AMBIENT PARTICLE CANVAS
   =================================================================== */
function initAmbientCanvas() {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };
  window.addEventListener('mousemove', (e) => {
    mouse.targetX = e.clientX;
    mouse.targetY = e.clientY;
  });

  // Particle network
  const particleCount = Math.min(Math.floor((width * height) / 22000), 55);
  const particles = [];

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 1.8 + 0.6,
      color: Math.random() > 0.5 ? 'rgba(0, 240, 255, ' : 'rgba(139, 92, 246, '
    });
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    // Smooth mouse inertia
    mouse.x += (mouse.targetX - mouse.x) * 0.05;
    mouse.y += (mouse.targetY - mouse.y) * 0.05;

    // Draw and connect particles
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      // Wrap around edges
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      // Mouse attraction
      const dxMouse = mouse.x - p.x;
      const dyMouse = mouse.y - p.y;
      const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
      if (distMouse < 180) {
        p.x -= (dxMouse / distMouse) * 0.6;
        p.y -= (dyMouse / distMouse) * 0.6;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color + '0.6)';
      ctx.fill();

      // Connections between nearby particles
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          const alpha = (1 - dist / 130) * 0.18;
          ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(render);
  }

  render();
}

/* ===================================================================
   2. KINETIC TEXT SCRAMBLER / DECODER EFFECT
   =================================================================== */
function initTextScramble() {
  const chars = 'ABCDEF0123456789!<>-_\\/[]{}—=+*^?#________';
  const scrambleElements = document.querySelectorAll('.scramble-hover');

  scrambleElements.forEach((el) => {
    const originalText = el.getAttribute('data-original') || el.innerText;
    let interval = null;

    function scramble() {
      let iteration = 0;
      clearInterval(interval);

      interval = setInterval(() => {
        el.innerText = originalText
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) {
              return originalText[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('');

        if (iteration >= originalText.length) {
          clearInterval(interval);
        }
        iteration += 1 / 2;
      }, 30);
    }

    // Trigger on hover
    el.addEventListener('mouseenter', scramble);

    // Initial decode for main headline
    if (el.classList.contains('gradient-text')) {
      setTimeout(scramble, 300);
    }
  });
}

/* ===================================================================
   3. 3D CARD PERSPECTIVE TILT
   =================================================================== */
function init3DTilt() {
  const tiltCard = document.getElementById('hero-3d-card');
  if (tiltCard) {
    tiltCard.addEventListener('mousemove', (e) => {
      const rect = tiltCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -12;
      const rotateY = ((x - centerX) / centerX) * 12;

      tiltCard.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
    });

    tiltCard.addEventListener('mouseleave', () => {
      tiltCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  }

  // Tilt on Bento Cards
  const bentoCards = document.querySelectorAll('.bento-card[data-tilt="true"]');
  bentoCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;

      card.style.transform = `perspective(800px) rotateX(${rotateX.toFixed(1)}deg) rotateY(${rotateY.toFixed(1)}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });
}

/* ===================================================================
   4. INTERACTIVE CLI TERMINAL PLAYGROUND (Git, CLI, Python & More)
   =================================================================== */
function initInteractiveTerminal() {
  const input = document.getElementById('terminal-input');
  const output = document.getElementById('terminal-output');
  const submitBtn = document.getElementById('terminal-submit-btn');
  const clearBtn = document.getElementById('btn-clear-term');
  const quickChips = document.querySelectorAll('.quick-cmd');

  if (!input || !output) return;

  const commands = {
    help: () => `
<span class="term-greeting">Available Commands:</span><br>
  • <strong class="term-cmd-highlight">whoami</strong>       : Quick intro<br>
  • <strong class="term-cmd-highlight">about</strong>        : College & what I'm studying<br>
  • <strong class="term-cmd-highlight">skills</strong>       : Tools & languages I use<br>
  • <strong class="term-cmd-highlight">python</strong>       : Check Python setup<br>
  • <strong class="term-cmd-highlight">git status</strong>   : Check portfolio git status<br>
  • <strong class="term-cmd-highlight">cli</strong>          : My terminal setup<br>
  • <strong class="term-cmd-highlight">projects</strong>     : Small projects I'm working on<br>
  • <strong class="term-cmd-highlight">contact</strong>      : Email and LinkedIn<br>
  • <strong class="term-cmd-highlight">matrix</strong>       : Just for fun<br>
  • <strong class="term-cmd-highlight">clear</strong>        : Clear screen
`,
    whoami: () => `
Nitesh Kumar — 1st Year CSE (AI & ML) Student<br>
College  : Newton School of Technology (NST), Pune (Batch of 2026)<br>
Learning : Python, Terminal/CLI, Git, and ML basics<br>
Location : Pune, India
`,
    about: () => `
<span class="m-cyan">=== ABOUT NITESH ===</span><br>
Started B.Tech in CSE (AI & ML) in 2026 at <a href="https://www.newtonschool.co/" target="_blank" class="glow-link">NST Pune</a>.<br>
Still early in my journey, mostly learning Python, getting comfortable with the terminal, and building small projects to practice.
`,
    skills: () => `
<span class="m-cyan">=== WHAT I USE ===</span><br>
1. <strong class="text-white">Python 3</strong>   : [██████████░░░░░░░░] Learning OOP, NumPy, Pandas<br>
2. <strong class="text-white">Unix CLI</strong>   : [█████████░░░░░░░░░] Bash, Zsh, Neovim, tmux<br>
3. <strong class="text-white">Git/GitHub</strong> : [███████████░░░░░░░] Commits, branches, PRs<br>
4. <strong class="text-white">AI & ML</strong>    : [█████░░░░░░░░░░░░░] Just getting started (Jupyter, OpenCV)
`,
    'python --version': () => `Python 3.12.4`,
    python: () => `
Python 3.12.4 (main)<br>
Type "help", "copyright", "credits" or "license" for more info.<br>
>>> <span class="c-var">name</span> = <span class="c-str">"Nitesh Kumar"</span><br>
>>> <span class="c-var">learning</span> = [<span class="c-str">"Python"</span>, <span class="c-str">"Git"</span>, <span class="c-str">"AI/ML"</span>]<br>
>>> <span class="c-func">print</span>(<span class="c-str">f"Hey, I'm {name}"</span>)<br>
<span class="m-success">Hey, I'm Nitesh Kumar</span>
`,
    'git status': () => `
On branch <span class="m-cyan">main</span><br>
Your branch is up to date with 'origin/main'.<br>
<br>
nothing to commit, working tree clean.
`,
    git: () => `
git version 2.44.0<br>
Using Git daily for college work and personal projects.
`,
    cli: () => `
Setup: Zsh + Neovim + tmux.<br>
Trying to do more from the keyboard and less with the mouse.
`,
    projects: () => `
<span class="m-cyan">=== PROJECTS ===</span><br>
1. <strong>Number Guesser AI</strong> - Simple Python probability guessing script.<br>
2. <strong>dotfiles</strong>          - My Zsh, Neovim & tmux config files.<br>
3. <strong>Weather CLI</strong>       - Terminal weather fetcher using Python requests.<br>
4. <strong>This Portfolio</strong>    - Hand-coded vanilla HTML, CSS & JS.<br>
Type <strong class="term-cmd-highlight">contact</strong> if you want to collaborate!
`,
    contact: () => `
<span class="m-cyan">=== CONTACT ===</span><br>
• Email   : <a href="mailto:niteshh.kumar@icloud.com" class="glow-link">niteshh.kumar@icloud.com</a><br>
• LinkedIn: <a href="https://www.linkedin.com/in/nitesh-kumar-nst/" target="_blank" class="glow-link">linkedin.com/in/nitesh-kumar-nst</a><br>
• College : Newton School of Technology (NST Pune)
`,
    matrix: () => `
<span style="color: #00f5a0; font-family: monospace;">
01001110 01001001 01010100 01000101 01010011 01001000<br>
Wake up, Nitesh... time to study DSA. 🐇
</span>
`
  };

  function executeCommand(rawCmd) {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    // Echo command line
    const cmdRow = document.createElement('div');
    cmdRow.className = 'term-line';
    cmdRow.innerHTML = `<span class="term-prompt">nitesh@nst:~$</span> <span class="term-cmd">${escapeHtml(rawCmd)}</span>`;
    output.appendChild(cmdRow);

    // Process
    if (cmd === 'clear') {
      output.innerHTML = '';
    } else if (commands[cmd]) {
      const res = document.createElement('div');
      res.className = 'term-result';
      res.innerHTML = typeof commands[cmd] === 'function' ? commands[cmd]() : commands[cmd];
      output.appendChild(res);
    } else {
      const err = document.createElement('div');
      err.className = 'term-result';
      err.innerHTML = `<span style="color: #f43f5e;">zsh: command not found: ${escapeHtml(rawCmd)}. Type <strong class="term-cmd-highlight">help</strong> for a list of valid commands.</span>`;
      output.appendChild(err);
    }

    // Scroll to bottom
    output.scrollTop = output.scrollHeight;
    input.value = '';
  }

  // Keyboard Enter
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      executeCommand(input.value);
    }
  });

  submitBtn.addEventListener('click', () => {
    executeCommand(input.value);
    input.focus();
  });

  clearBtn.addEventListener('click', () => {
    output.innerHTML = '';
  });

  // Quick suggestions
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
   5. EMAIL COPY & TOAST NOTIFICATION SYSTEM
   =================================================================== */
function initEmailCopy() {
  const copyButtons = document.querySelectorAll('.copy-email-btn');

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = btn.getAttribute('data-email') || 'niteshh.kumar@icloud.com';

      navigator.clipboard.writeText(email).then(
        () => {
          showToast(`Copied to clipboard: ${email}`, 'success');
        },
        () => {
          // Fallback
          window.location.href = `mailto:${email}`;
        }
      );
    });
  });
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<i data-lucide="check-circle" style="color: var(--cyan); width: 18px; height: 18px;"></i> <span>${message}</span>`;

  container.appendChild(toast);
  if (window.lucide) window.lucide.createIcons();

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

/* ===================================================================
   6. CONTACT FORM DISPATCHER
   =================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('sender-name').value;
    const email = document.getElementById('sender-email').value;
    const msg = document.getElementById('sender-msg').value;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Hi Nitesh,\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`);

    window.location.href = `mailto:niteshh.kumar@icloud.com?subject=${subject}&body=${body}`;
    showToast('Launching email client with pre-filled message...', 'success');
  });
}

/* ===================================================================
   7. CLICKABLE WORDS HANDLER
   =================================================================== */
function initClickableWords() {
  const clickableWords = document.querySelectorAll('.clickable-word');
  clickableWords.forEach((word) => {
    word.addEventListener('click', () => {
      const link = word.getAttribute('data-link');
      if (link) {
        window.open(link, '_blank', 'noopener,noreferrer');
      }
    });
  });
}

/* ===================================================================
   8. NAVIGATION & SMOOTH SCROLL (Navbar Links & Mobile Drawer)
   =================================================================== */
function initNavigation() {
  const navLinksContainer = document.querySelector('.nav-links');
  const mobileToggle = document.getElementById('mobile-toggle');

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

    // Close when clicking outside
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

  // Smooth scroll for all hash links with fixed navbar offset
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();

        // Close mobile menu if open
        if (navLinksContainer && navLinksContainer.classList.contains('active')) {
          navLinksContainer.classList.remove('active');
          if (mobileToggle) {
            mobileToggle.innerHTML = '<i data-lucide="menu"></i>';
            if (window.lucide) window.lucide.createIcons();
          }
        }

        const navOffset = 85;
        const targetPosition =
          targetElement.getBoundingClientRect().top + window.pageYOffset - navOffset;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });

        // Trigger cinematic landing pulse effect on targeted section
        targetElement.classList.remove('section-landed');
        void targetElement.offsetWidth; // Force CSS reflow
        targetElement.classList.add('section-landed');
        setTimeout(() => {
          targetElement.classList.remove('section-landed');
        }, 1600);

        // Update URL hash cleanly
        if (history.pushState) {
          history.pushState(null, null, targetId);
        }
      }
    });
  });

  // Active link highlight on scroll
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links .nav-item');

  window.addEventListener('scroll', () => {
    const scrollPos = window.pageYOffset + 120;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navItems.forEach((link) => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  });
}

/* ===================================================================
   9. SCROLL-DRIVEN REVEAL, PROGRESS BAR & CARD SPOTLIGHT
   =================================================================== */
function initScrollAnimations() {
  // Elements that reveal as user scrolls
  const revealElements = document.querySelectorAll(
    '.section-badge, .section-title, .section-subtitle, .bento-card, .terminal-window, .project-card, .ecosystem-cat-card, .contact-card-glass, .about-highlights, .hero-metrics'
  );

  revealElements.forEach((el) => {
    el.classList.add('reveal-on-scroll');

    // Subtle stagger on sibling cards
    if (el.parentElement) {
      const siblings = Array.from(el.parentElement.children).filter((c) =>
        c.classList.contains('reveal-on-scroll')
      );
      const idx = siblings.indexOf(el);
      if (idx > 0) {
        el.style.transitionDelay = `${(idx * 0.1).toFixed(2)}s`;
      }
    }
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // Top Scroll Progress Line
  const progressBar = document.getElementById('scroll-progress');
  window.addEventListener(
    'scroll',
    () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0 && progressBar) {
        const progress = (window.pageYOffset / totalHeight) * 100;
        progressBar.style.width = `${progress}%`;
      }
    },
    { passive: true }
  );

  // Dynamic Mouse Spotlight Illumination on Cards
  const spotlightCards = document.querySelectorAll(
    '.bento-card, .glass-3d-card, .terminal-window, .ecosystem-cat-card'
  );
  spotlightCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

/* ===================================================================
   10. MAGNETIC PHYSICS MICRO-INTERACTIONS
   =================================================================== */
function initMagneticElements() {
  const magnetics = document.querySelectorAll(
    '.btn-primary, .btn-secondary, .btn-nav-cta, .quick-cmd, .brand-logo, .social-btn'
  );

  magnetics.forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
      btn.style.transition = 'transform 0.35s var(--ease-spring)';
      setTimeout(() => {
        btn.style.transition = '';
      }, 350);
    });
  });
}
