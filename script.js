/**
 * Portfolio Interactive Scripts — Nitesh Kumar
 * Three.js 3D WebGL Hero, Constellation Canvas, Silk Transitions & Terminal
 */

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  initHeroWebGL();
  initConstellationCanvas();
  initSmoothTransitions();
  initScrollReveals();
  init3DTiltCards();
  initInteractiveTerminal();
  initEmailCopy();
  initContactForm();
});

/* ===================================================================
   1. THREE.JS 3D WEBGL HERO SCENE (Interactive Geometry + Starfield)
   =================================================================== */
function initHeroWebGL() {
  const canvas = document.getElementById('hero-webgl');
  if (!canvas || !window.THREE) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    45,
    canvas.clientWidth / (canvas.clientHeight || window.innerHeight),
    0.1,
    100
  );
  camera.position.set(0, 0, 8);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.parentElement.clientWidth, canvas.parentElement.clientHeight);

  // Group positioned on the right side (editorial balance)
  const sculptureGroup = new THREE.Group();
  sculptureGroup.position.set(2.3, 0.1, 0);
  scene.add(sculptureGroup);

  // 1. Inner faceted glass/metallic core
  const coreGeo = new THREE.IcosahedronGeometry(1.55, 1);
  const coreMat = new THREE.MeshStandardMaterial({
    color: 0x3b82f6,
    emissive: 0x0b4ec2,
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.8,
    flatShading: true,
    transparent: true,
    opacity: 0.9
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  sculptureGroup.add(coreMesh);

  // 2. Outer crisp wireframe cage
  const wireGeo = new THREE.IcosahedronGeometry(1.88, 1);
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    wireframe: true,
    transparent: true,
    opacity: 0.28
  });
  const wireMesh = new THREE.Mesh(wireGeo, wireMat);
  sculptureGroup.add(wireMesh);

  // 3. Orbital architectural rings
  const ringGeo = new THREE.TorusGeometry(2.45, 0.012, 16, 120);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.35
  });
  const ring1 = new THREE.Mesh(ringGeo, ringMat);
  ring1.rotation.x = Math.PI / 2.6;
  ring1.rotation.y = 0.3;
  sculptureGroup.add(ring1);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(2.85, 0.008, 16, 120),
    new THREE.MeshBasicMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.25 })
  );
  ring2.rotation.x = -Math.PI / 3;
  ring2.rotation.z = 0.5;
  sculptureGroup.add(ring2);

  // 4. Subtle 3D dust / star particles
  const particleCount = 160;
  const pPositions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    pPositions[i * 3] = (Math.random() - 0.5) * 16;
    pPositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
    pPositions[i * 3 + 2] = (Math.random() - 0.5) * 8;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.04,
    transparent: true,
    opacity: 0.55
  });
  const stars = new THREE.Points(pGeo, pMat);
  scene.add(stars);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
  keyLight.position.set(5, 5, 5);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0x93c5fd, 2.2, 20);
  rimLight.position.set(-4, -2, 3);
  scene.add(rimLight);

  // Responsive layout adjustment
  function updateLayout() {
    const w = canvas.parentElement.clientWidth;
    const h = canvas.parentElement.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);

    if (w < 900) {
      sculptureGroup.position.set(0, -0.5, -1.8);
      sculptureGroup.scale.set(0.75, 0.75, 0.75);
    } else {
      sculptureGroup.position.set(2.3, 0.1, 0);
      sculptureGroup.scale.set(1, 1, 1);
    }
  }
  updateLayout();
  window.addEventListener('resize', updateLayout);

  // Mouse & Scroll inertia
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener('mousemove', (e) => {
    pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
    pointer.ty = -(e.clientY / window.innerHeight - 0.5) * 2;
  });

  const clock = new THREE.Clock();

  function animate() {
    const t = clock.getElapsedTime();
    pointer.x += (pointer.tx - pointer.x) * 0.05;
    pointer.y += (pointer.ty - pointer.y) * 0.05;

    const scrollFactor = window.scrollY * 0.0015;

    coreMesh.rotation.y = t * 0.18 + pointer.x * 0.4 + scrollFactor;
    coreMesh.rotation.x = t * 0.12 + pointer.y * 0.3;

    wireMesh.rotation.y = -t * 0.1 + pointer.x * 0.25;
    wireMesh.rotation.z = t * 0.08;

    ring1.rotation.z = t * 0.15;
    ring2.rotation.y = -t * 0.12;

    sculptureGroup.position.y =
      (window.innerWidth < 900 ? -0.5 : 0.1) + Math.sin(t * 0.9) * 0.14 - scrollFactor * 1.2;

    stars.rotation.y = t * 0.02 + pointer.x * 0.04;

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();
}

/* ===================================================================
   2. CONSTELLATION CANVAS (Contact Section — Glowing Nodes & Lines)
   =================================================================== */
function initConstellationCanvas() {
  const canvas = document.getElementById('constellation-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let w = 0;
  let h = 0;
  const nodes = [];
  const count = 42;
  const mouse = { x: -999, y: -999 };

  function resize() {
    w = canvas.width = canvas.parentElement.clientWidth;
    h = canvas.height = canvas.parentElement.clientHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < count; i++) {
    nodes.push({
      x: Math.random() * (w || 1200),
      y: Math.random() * (h || 700),
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.8 + 1.1,
      glow: Math.random() > 0.65
    });
  }

  canvas.parentElement.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  function draw() {
    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;

      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;

      // Subtle mouse attraction
      const dxm = mouse.x - n.x;
      const dym = mouse.y - n.y;
      const dm = Math.sqrt(dxm * dxm + dym * dym);
      if (dm < 180 && dm > 1) {
        n.x += (dxm / dm) * 0.25;
        n.y += (dym / dm) * 0.25;
      }

      // Draw star glow
      if (n.glow) {
        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, 14);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 14, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.fill();

      // Constellation lines
      for (let j = i + 1; j < nodes.length; j++) {
        const n2 = nodes[j];
        const dx = n.x - n2.x;
        const dy = n.y - n2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 155) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(n2.x, n2.y);
          ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - dist / 155) * 0.24})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }
  draw();
}

/* ===================================================================
   3. ULTRA-SMOOTH SECTION TRANSITIONS, CURTAIN & THEME OBSERVER
   =================================================================== */
function initSmoothTransitions() {
  const header = document.getElementById('site-header');
  const nav = document.getElementById('header-nav');
  const mobileToggle = document.getElementById('mobile-toggle');
  const curtain = document.getElementById('page-curtain');
  const curtainLabel = document.getElementById('curtain-label');
  const rulerIndicator = document.getElementById('ruler-indicator');
  const progressBar = document.getElementById('scroll-progress');
  const navLinks = document.querySelectorAll('.nav-link');
  const bands = document.querySelectorAll('section.band');

  // Mobile menu toggle
  if (mobileToggle && nav) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      nav.classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target) && !mobileToggle.contains(e.target)) {
        nav.classList.remove('open');
      }
    });
  }

  // Smooth silk curtain transition when clicking any section anchor
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      if (nav) nav.classList.remove('open');

      const label = targetEl.getAttribute('data-label') || 'NITESH.DEV';
      if (curtain && curtainLabel) {
        curtainLabel.textContent = label;
        curtain.classList.remove('leaving');
        curtain.classList.add('entering');

        setTimeout(() => {
          const top = targetEl.getBoundingClientRect().top + window.pageYOffset - 60;
          window.scrollTo({ top, behavior: 'auto' });

          curtain.classList.remove('entering');
          curtain.classList.add('leaving');

          setTimeout(() => {
            curtain.classList.remove('leaving');
          }, 550);
        }, 320);
      } else {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Scroll tracking: header state, progress bar, active section & Ivory/Cobalt theme switch
  function onScroll() {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('scrolled', y > 40);
    }

    const total = document.documentElement.scrollHeight - window.innerHeight;
    if (total > 0 && progressBar) {
      progressBar.style.width = `${(y / total) * 100}%`;
    }

    const checkPoint = y + window.innerHeight * 0.38;
    bands.forEach((band) => {
      const top = band.offsetTop;
      const bottom = top + band.offsetHeight;
      if (checkPoint >= top && checkPoint < bottom) {
        const id = band.getAttribute('id');
        const theme = band.getAttribute('data-theme');
        const label = band.getAttribute('data-label');

        document.body.classList.toggle('on-ivory', theme === 'ivory');
        if (rulerIndicator && label) rulerIndicator.textContent = label;

        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ===================================================================
   4. SCROLL REVEAL SYSTEM
   =================================================================== */
function initScrollReveals() {
  const items = document.querySelectorAll('.reveal-item');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach((el, idx) => {
    const parent = el.parentElement;
    if (parent && parent.classList.contains('editorial-cards-grid')) {
      const siblingIdx = Array.from(parent.children).indexOf(el);
      el.style.transitionDelay = `${siblingIdx * 0.08}s`;
    }
    observer.observe(el);
  });
}

/* ===================================================================
   5. SUBTLE 3D TILT ON ARCHITECTURAL CARDS
   =================================================================== */
function init3DTiltCards() {
  document.querySelectorAll('[data-tilt-3d]').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ===================================================================
   6. INTERACTIVE CLI TERMINAL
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
  • <strong class="term-cmd-highlight">about</strong>        : College &amp; what I'm studying<br>
  • <strong class="term-cmd-highlight">skills</strong>       : Tools &amp; languages I use<br>
  • <strong class="term-cmd-highlight">python</strong>       : Check Python setup<br>
  • <strong class="term-cmd-highlight">git status</strong>   : Check portfolio git status<br>
  • <strong class="term-cmd-highlight">projects</strong>     : Small projects I'm working on<br>
  • <strong class="term-cmd-highlight">contact</strong>      : Email, GitHub &amp; LinkedIn<br>
  • <strong class="term-cmd-highlight">clear</strong>        : Clear screen
`,
    whoami: () => `
Nitesh Kumar — 1st Year CSE (AI &amp; ML) Student<br>
College  : Newton School of Technology (NST), Pune (Batch of 2026)<br>
Learning : Python, Terminal/CLI, Git, and ML basics<br>
Location : Pune, India
`,
    about: () => `
<span class="m-cyan">=== ABOUT NITESH ===</span><br>
Started B.Tech in CSE (AI &amp; ML) in 2026 at <a href="https://www.newtonschool.co/" target="_blank" class="m-cyan">NST Pune</a>.<br>
Still early in my journey — mostly learning Python, getting comfortable with the terminal, and building small projects to practice.
`,
    skills: () => `
<span class="m-cyan">=== WHAT I USE ===</span><br>
1. Python 3   : [██████████░░░░░░░░] Learning OOP, NumPy, Pandas<br>
2. Unix CLI   : [█████████░░░░░░░░░] Bash, Zsh, Neovim, tmux<br>
3. Git/GitHub : [███████████░░░░░░░] Commits, branches, PRs<br>
4. AI &amp; ML    : [█████░░░░░░░░░░░░░] Just getting started (Jupyter, OpenCV)
`,
    'python --version': () => `Python 3.12.4`,
    python: () => `
Python 3.12.4 (main)<br>
>>> <span class="c-var">name</span> = <span class="c-str">"Nitesh Kumar"</span><br>
>>> <span class="c-var">learning</span> = [<span class="c-str">"Python"</span>, <span class="c-str">"Git"</span>, <span class="c-str">"AI/ML"</span>]<br>
>>> <span class="c-func">print</span>(<span class="c-str">f"Hey, I'm {name}"</span>)<br>
<span class="m-success">Hey, I'm Nitesh Kumar</span>
`,
    'git status': () => `
On branch <span class="m-cyan">main</span><br>
Your branch is up to date with 'origin/main'.<br>
nothing to commit, working tree clean.
`,
    projects: () => `
<span class="m-cyan">=== PROJECTS ===</span><br>
1. <strong>Number Guesser AI</strong> - Simple Python probability guessing script.<br>
2. <strong>dotfiles</strong>          - My Zsh, Neovim &amp; tmux config files.<br>
3. <strong>Weather CLI</strong>       - Terminal weather fetcher using Python requests.<br>
4. <strong>This Portfolio</strong>    - Hand-coded vanilla HTML, CSS, JS &amp; Three.js.
`,
    contact: () => `
<span class="m-cyan">=== CONTACT ===</span><br>
• Email   : <a href="mailto:niteshh.kumar@icloud.com" class="m-cyan">niteshh.kumar@icloud.com</a><br>
• LinkedIn: <a href="https://www.linkedin.com/in/nitesh-kumar-nst/" target="_blank" class="m-cyan">linkedin.com/in/nitesh-kumar-nst</a><br>
• GitHub  : <a href="https://github.com/nitteshx" target="_blank" class="m-cyan">github.com/nitteshx</a>
`
  };

  function runCmd(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    const line = document.createElement('div');
    line.className = 'term-line';
    line.innerHTML = `<span class="term-prompt">nitesh@nst:~$</span> <span class="term-cmd">${escapeHtml(raw)}</span>`;
    output.appendChild(line);

    if (cmd === 'clear') {
      output.innerHTML = '';
    } else if (commands[cmd]) {
      const res = document.createElement('div');
      res.className = 'term-result';
      res.innerHTML = commands[cmd]();
      output.appendChild(res);
    } else {
      const err = document.createElement('div');
      err.className = 'term-result';
      err.innerHTML = `<span style="color:#f87171;">zsh: command not found: ${escapeHtml(raw)}. Type <strong class="term-cmd-highlight">help</strong>.</span>`;
      output.appendChild(err);
    }

    output.scrollTop = output.scrollHeight;
    input.value = '';
  }

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') runCmd(input.value);
  });
  submitBtn.addEventListener('click', () => {
    runCmd(input.value);
    input.focus();
  });
  clearBtn.addEventListener('click', () => {
    output.innerHTML = '';
  });
  quickChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const cmd = chip.getAttribute('data-cmd');
      if (cmd) runCmd(cmd);
    });
  });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.innerText = text;
  return div.innerHTML;
}

/* ===================================================================
   7. COPY EMAIL & CONTACT FORM
   =================================================================== */
function initEmailCopy() {
  document.querySelectorAll('.copy-email-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = btn.getAttribute('data-email') || 'niteshh.kumar@icloud.com';
      navigator.clipboard.writeText(email).then(
        () => showToast(`Copied: ${email}`),
        () => (window.location.href = `mailto:${email}`)
      );
    });
  });
}

function showToast(msg) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = `✓ ${msg}`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('sender-name').value;
    const email = document.getElementById('sender-email').value;
    const msg = document.getElementById('sender-msg').value;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Hi Nitesh,\n\nName: ${name}\nEmail: ${email}\n\n${msg}`);
    window.location.href = `mailto:niteshh.kumar@icloud.com?subject=${subject}&body=${body}`;
    showToast('Opening your email client...');
  });
}
