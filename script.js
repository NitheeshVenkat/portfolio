// ===================================================================
// NITHEESH V - RETRO-OS & NEO-BRUTALIST ENGINE (c-na.dev Style)
// ===================================================================

// ── 1. RETRO WEB AUDIO API ENGINE ──
let audioCtx = null;
let soundEnabled = true;

function initAudio() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function playRetroClick(freq = 620, type = 'square', duration = 0.04, gainVal = 0.03) {
  if (!soundEnabled) return;
  try {
    initAudio();
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {}
}

const soundToggleBtn = document.getElementById('sound-toggle');
if (soundToggleBtn) {
  soundToggleBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundToggleBtn.classList.toggle('muted', !soundEnabled);
    soundToggleBtn.title = soundEnabled ? 'Sound ON' : 'Sound OFF';
    showToast(soundEnabled ? 'Retro sound enabled 🔊' : 'Retro sound muted 🔇');
    if (soundEnabled) playRetroClick(780, 'square', 0.06, 0.04);
  });
}

// ── 2. RETRO MAC OS RIGHT SCROLLBAR SYNC ──
const scrollThumb = document.getElementById('scroll-thumb');
const scrollTrack = document.getElementById('scroll-track');
const scrollUpBtn = document.getElementById('scroll-up-btn');
const scrollDownBtn = document.getElementById('scroll-down-btn');

function updateRetroScrollbar() {
  if (!scrollThumb || !scrollTrack) return;
  const scrollY = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const trackHeight = scrollTrack.clientHeight - scrollThumb.clientHeight;

  if (maxScroll > 0 && trackHeight > 0) {
    const thumbPos = (scrollY / maxScroll) * trackHeight;
    scrollThumb.style.top = `${Math.max(0, Math.min(thumbPos, trackHeight))}px`;
  }
}

window.addEventListener('scroll', updateRetroScrollbar, { passive: true });
window.addEventListener('resize', updateRetroScrollbar);

if (scrollUpBtn) {
  scrollUpBtn.addEventListener('click', () => {
    playRetroClick(700, 'square', 0.04, 0.03);
    window.scrollBy({ top: -300, behavior: 'smooth' });
  });
}
if (scrollDownBtn) {
  scrollDownBtn.addEventListener('click', () => {
    playRetroClick(500, 'square', 0.04, 0.03);
    window.scrollBy({ top: 300, behavior: 'smooth' });
  });
}

// ── 3. CUSTOM PIXEL CURSOR ──
const cursor = document.getElementById('cursor');
if (cursor) {
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
  });

  document.querySelectorAll('a, button, .cna-card, .skill-chip-btn').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1.6)';
      cursor.style.backgroundColor = '#1a5fb4';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      cursor.style.backgroundColor = '#00e5a3';
    });
  });
}

// ── 4. STACK.APP INTERACTIVE SKILL INSPECTOR (c-na.dev style) ──
const stackDatabase = {
  'Python': {
    icon: '🐍',
    title: 'Python (3.10+)',
    desc: 'Core language for building computer vision pipelines, YOLOv8 object detection, OpenCV video parsing, and backend Flask REST microservices.',
    meta: 'Production Experience: 2+ Years · Ramco Systems & CIT Projects'
  },
  'YOLOv8': {
    icon: '🎯',
    title: 'YOLOv8 Object Detection',
    desc: 'Deep learning vision model employed for multi-class vehicular detection, density estimation, and high-speed bounding box localization in surveillance footage.',
    meta: 'Flagship Investigation System · Real-time Inference'
  },
  'OpenCV': {
    icon: '👁️',
    title: 'OpenCV Computer Vision',
    desc: 'Used for video frame pre-processing, adaptive thresholding, morphological transformations, motion tracking, and ROI isolation for forensic analysis.',
    meta: 'Traffic Analytics & Video Ingestion Pipeline'
  },
  'Flask': {
    icon: '⚡',
    title: 'Flask Micro-Framework',
    desc: 'Engineered modular RESTful APIs handling video uploads, vehicle database lookups, traffic challan histories, and multi-turn conversational agents.',
    meta: 'Internship at Ramco Systems & AI Surveillance Backend'
  },
  'ReactJS': {
    icon: '⚛️',
    title: 'React.js & Modern UI',
    desc: 'Crafting responsive, component-driven client portals, real-time investigation dashboards, and centralized academic management interfaces.',
    meta: 'Altruistyn Innovation Internship & AI Investigation Portal'
  },
  'MongoDB': {
    icon: '🍃',
    title: 'MongoDB (NoSQL)',
    desc: 'Document schema design for indexing vehicle registration numbers, case violation archives, traffic fines, and user authentication records.',
    meta: 'MongoDB University Certified · High-speed Indexing'
  },
  'JavaScript': {
    icon: '📜',
    title: 'Modern JavaScript (ES6+)',
    desc: 'Building client-side interactive logic, asynchronous fetch workflows, state management, and real-time DOM telemetry.',
    meta: 'Frontend & Full-Stack Applications'
  },
  'Java': {
    icon: '☕',
    title: 'Java (OOP & DSA)',
    desc: 'Strong foundation in object-oriented software engineering, data structures, algorithm optimization, and enterprise software principles.',
    meta: 'Academic Foundations & LeetCode/Problem Solving'
  },
  'SQL': {
    icon: '🗄️',
    title: 'SQL & Relational DBs',
    desc: 'Structured database schemas, complex join queries, transaction management, and relational modeling with MySQL.',
    meta: 'Academic Coursework & Relational Data Management'
  },
  'OCR': {
    icon: '🔤',
    title: 'OCR (Optical Character Recognition)',
    desc: 'Extracting vehicle license plate alphanumeric strings from CCTV video frames across varied lighting and angle distortions.',
    meta: 'Tesseract OCR & Custom Number Plate Processing'
  },
  'Git': {
    icon: '🐙',
    title: 'Git & GitHub',
    desc: 'Version control workflows, continuous integration, branch management, pull requests, and collaborative software development.',
    meta: 'GitHub: NitheeshVenkat'
  },
  'Tailwind': {
    icon: '🎨',
    title: 'Tailwind CSS',
    desc: 'Rapid component-driven styling, responsive design systems, and modern utility-first CSS architecture.',
    meta: 'Used in AI Surveillance System Dashboard'
  },
  'English': {
    icon: '🌐',
    title: 'English (Professional)',
    desc: 'Fluent spoken and written communication for technical documentation, client presentations, and cross-functional team collaboration.',
    meta: 'Professional Working Proficiency'
  }
};

const skillButtons = document.querySelectorAll('.skill-chip-btn');
const stackIcon = document.getElementById('stack-icon');
const stackTitle = document.getElementById('stack-title');
const stackDesc = document.getElementById('stack-desc');
const stackMeta = document.getElementById('stack-meta');

skillButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    playRetroClick(680, 'square', 0.05, 0.03);
    skillButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const techName = btn.getAttribute('data-tech');
    const data = stackDatabase[techName];
    if (data && stackIcon && stackTitle && stackDesc && stackMeta) {
      stackIcon.textContent = data.icon;
      stackTitle.textContent = data.title;
      stackDesc.textContent = data.desc;
      stackMeta.textContent = data.meta;
    }
  });
});

// ── 5. PROJECT FILTERING (c-na.dev style) ──
const filterPills = document.querySelectorAll('.filter-pill');
const projectCards = document.querySelectorAll('.cna-card');

filterPills.forEach(pill => {
  pill.addEventListener('click', () => {
    playRetroClick(540, 'square', 0.05, 0.03);
    filterPills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');

    const filter = pill.getAttribute('data-filter');
    projectCards.forEach(card => {
      const cats = card.getAttribute('data-category') || '';
      if (filter === 'all' || cats.includes(filter)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
    updateRetroScrollbar();
  });
});

// ── 6. PROJECT TECHNICAL MODAL (c-na.dev window) ──
const modalOverlay = document.getElementById('project-modal');
const modalFilename = document.getElementById('modal-filename');
const modalBody = document.getElementById('modal-body');

const projectDetailsDatabase = {
  'surveillance': {
    filename: 'ai_surveillance_architecture.doc',
    category: 'FLAGSHIP PROJECT · COMPUTER VISION & INVESTIGATION',
    title: 'AI Surveillance and Smart Investigation System Using Face Recognition and Object Detection',
    summary: 'Developing an AI-powered surveillance and smart investigation system that analyzes uploaded traffic and road surveillance videos to detect vehicles, recognize faces, and identify vehicle number plates. The system supports investigation by retrieving associated vehicle details, previous case records, and traffic challan information, including violation reasons and fine amounts. Features a web-based dashboard with user authentication, video uploads, detection history, and centralized database records.',
    flow: [
      { num: '01', title: 'Video Ingestion', desc: 'Secure multipart upload pipeline on Flask supporting high-framerate CCTV footage.' },
      { num: '02', title: 'YOLOv8 Detection', desc: 'Real-time vehicle bounding box classification & face region of interest isolation.' },
      { num: '03', title: 'OCR & Biometrics', desc: 'License plate text parsing & face feature vector cross-matching.' },
      { num: '04', title: 'Police Dashboard', desc: 'React.js investigation view pulling vehicle registry, challan history & fines from MongoDB.' }
    ],
    highlights: [
      'Multi-task neural network orchestration combining YOLOv8 for object localization and biometric face recognition models.',
      'Robust OCR pipeline designed to reliably parse state registration number plates under motion blur and varied illumination.',
      'Centralized investigation backend cross-referencing previous criminal cases, active warrants, and unpaid traffic fines.',
      'React frontend dashboard with role-based access control, analytics history, and structured incident reporting.'
    ],
    tech: ['Python', 'YOLOv8', 'OpenCV', 'Face Recognition Models', 'OCR', 'Flask', 'React.js', 'Tailwind CSS', 'MongoDB'],
    github: 'https://github.com/NitheeshVenkat',
    status: 'In Active Development (2026)'
  },
  'cubish': {
    filename: 'cubish_insurance_platform.doc',
    category: 'FULL-STACK WEB & DATABASE OPTIMIZATION',
    title: 'Cubish — Fully Operational Insurance Website',
    summary: 'A fully operational insurance platform engineered with React.js, Vite, and MySQL. Features dynamic quote generation across multiple insurance plans, real-time data synchronization, minimal API call overhead, and fully responsive layouts across devices.',
    flow: [
      { num: '01', title: 'React & Vite Frontend', desc: 'Interactive, fast-loading UI with modular state management and seamless navigation.' },
      { num: '02', title: 'Dynamic Quote System', desc: 'Instant calculation and multi-plan policy comparison engine for various insurance tiers.' },
      { num: '03', title: 'MySQL & Sync Layer', desc: 'Normalized schema, indexed queries, reduced API calls, and real-time data sync.' }
    ],
    highlights: [
      'Developed an interactive website with a user-friendly interface using React.js and Vite.',
      'Integrated a dynamic quote generation system for various insurance plans.',
      'Optimized website performance, achieving fast load times and seamless navigation.',
      'Implemented efficient code practices, reducing unnecessary API calls and improving speed.',
      'Designed a responsive layout to ensure a consistent experience across all devices.',
      'Built and optimized a MySQL database for efficient insurance data management.',
      'Integrated real-time data syncing to provide up-to-date information for users.'
    ],
    tech: ['React.js', 'Vite', 'MySQL', 'JavaScript', 'REST APIs', 'HTML5/CSS3', 'Responsive Design'],
    github: null,
    status: 'Completed'
  },
  'traffic-portal': {
    filename: 'cubish_insurance_platform.doc',
    category: 'FULL-STACK WEB & DATABASE OPTIMIZATION',
    title: 'Cubish — Fully Operational Insurance Website',
    summary: 'A fully operational insurance platform engineered with React.js, Vite, and MySQL.',
    flow: [
      { num: '01', title: 'React & Vite Frontend', desc: 'Interactive, fast-loading UI.' },
      { num: '02', title: 'Dynamic Quote System', desc: 'Instant calculation and multi-plan policy comparison.' },
      { num: '03', title: 'MySQL & Sync Layer', desc: 'Normalized schema, indexed queries & real-time sync.' }
    ],
    highlights: [
      'Developed an interactive website with a user-friendly interface using React.js and Vite.',
      'Integrated a dynamic quote generation system for various insurance plans.',
      'Optimized website performance, achieving fast load times and seamless navigation.',
      'Implemented efficient code practices, reducing unnecessary API calls and improving speed.',
      'Designed a responsive layout to ensure a consistent experience across all devices.',
      'Built and optimized a MySQL database for efficient insurance data management.',
      'Integrated real-time data syncing to provide up-to-date information for users.'
    ],
    tech: ['React.js', 'Vite', 'MySQL', 'JavaScript', 'REST APIs'],
    github: null,
    status: 'Completed'
  },
  'chatbot': {
    filename: 'ramco_sales_faq_bot.doc',
    category: 'ENTERPRISE AI & NLP · RAMCO SYSTEMS INTERNSHIP',
    title: 'Sales FAQ Chatbot with Semantic Search & Rephrasing',
    summary: 'Developed during my Fullstack & ML engineering internship at Ramco Systems. An enterprise customer support chatbot utilizing semantic embedding similarity search and response rephrasing to elevate customer inquiry resolution.',
    flow: [
      { num: '01', title: 'Query Vectorization', desc: 'Transforms user intent into dense semantic embeddings.' },
      { num: '02', title: 'Similarity Search', desc: 'Indexes official company documentation & product FAQs.' },
      { num: '03', title: 'Response Rephraser', desc: 'Generative AI layer converting technical answers into accessible conversational advice.' }
    ],
    highlights: [
      'Eliminated strict keyword constraints through deep semantic text search.',
      'Engineered and deployed scalable backend REST APIs with Flask.',
      'Maintained sub-300ms query latency through optimized indexing.'
    ],
    tech: ['Python', 'Flask', 'Semantic Search', 'NLP', 'Gen-AI', 'JavaScript', 'HTML5/CSS3'],
    github: 'https://github.com/NitheeshVenkat',
    status: 'Completed (Ramco Systems Internship)'
  }
};

window.openProjectModal = function(id) {
  const data = projectDetailsDatabase[id];
  if (!data || !modalBody || !modalOverlay) return;

  playRetroClick(750, 'square', 0.06, 0.04);
  if (modalFilename) modalFilename.textContent = data.filename;

  let flowHtml = '';
  if (data.flow && data.flow.length) {
    flowHtml = `
      <div class="modal-flow-grid">
        ${data.flow.map(f => `
          <div class="modal-flow-node">
            <span class="flow-num">${f.num}</span>
            <div class="flow-node-title">${f.title}</div>
            <div class="flow-node-desc">${f.desc}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  modalBody.innerHTML = `
    <div class="modal-headline-block">
      <span class="modal-category-tag">${data.category}</span>
      <h3 class="modal-heading">${data.title}</h3>
    </div>
    <p style="margin-bottom: 1rem;">${data.summary}</p>

    <div style="font-family: var(--font-display); font-weight: 700; margin-top: 1.25rem;">Pipeline &amp; Architecture:</div>
    ${flowHtml}

    <div style="font-family: var(--font-display); font-weight: 700; margin-top: 1.25rem;">Key Engineering Implementations:</div>
    <ul class="modal-specs-list">
      ${data.highlights.map(h => `<li>${h}</li>`).join('')}
    </ul>

    <div style="font-family: var(--font-display); font-weight: 700; margin-top: 1.25rem;">Tech Stack:</div>
    <div style="display: flex; flex-wrap: wrap; gap: 4px; margin-top: 0.5rem;">
      ${data.tech.map(t => `<span class="chip-white">${t}</span>`).join('')}
    </div>

    <div class="modal-cta-row">
      ${data.github ? `
        <a href="${data.github}" target="_blank" rel="noopener noreferrer" class="cna-btn-solid">
          View GitHub Repository
        </a>
      ` : ''}
      <button type="button" class="cna-btn-solid" style="background-color: var(--paper); color: var(--ink);" onclick="closeProjectModal()">
        Close Window
      </button>
    </div>
  `;

  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
};

window.closeProjectModal = function() {
  if (!modalOverlay) return;
  playRetroClick(450, 'square', 0.05, 0.03);
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
};

if (modalOverlay) {
  modalOverlay.addEventListener('click', e => {
    if (e.target === modalOverlay) closeProjectModal();
  });
}
window.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('open')) {
    closeProjectModal();
  }
});

// ── 7. PLAYGROUND TERMINAL WIDGET ──
const terminalScreen = document.getElementById('term-screen');
const terminalInput = document.getElementById('term-input');

const terminalData = {
  skills: `[CORE TECH STACK]:\n• Languages: Python, Java, JavaScript, SQL, HTML5, CSS3\n• AI/Vision: YOLOv8, OpenCV, OCR, Face Recognition, Semantic Search, NLP\n• Backend: Flask REST APIs | Frontend: React.js, Tailwind CSS\n• Databases: MongoDB, MySQL | Tools: Git, GitHub, Tableau, Figma\n• Languages: English (Fluent), Telugu (Native), Tamil (Conversational), Japanese (Learning)`,
  japan: `[JAPAN CAREER ASPIRATIONS]:\n• Status: Actively preparing for software / AI developer opportunities in Japan.\n• Language: Actively studying and learning Japanese.\n• Focus: Bilingual software engineer ready to relocate to Tokyo / Osaka tech ecosystems.`,
  surveillance: `[FLAGSHIP INVESTIGATION SYSTEM]:\n• AI-powered surveillance analyzing traffic CCTV feeds to detect vehicles, recognize faces, and parse number plates via OCR.\n• Correlates vehicle records, past criminal warrants, and traffic challans with fine amounts into a centralized React dashboard.`,
  experience: `[EXPERIENCE]:\n1. Ramco Systems (Fullstack & ML Intern | Jun-Jul 2025): Developed AI FAQ chatbot with semantic search & backend REST APIs.\n2. Altruistyn Innovation (Frontend Dev Intern | Aug 2024 - May 2025): College Management Portal UI & API integration.`,
  contact: `[GET IN TOUCH]:\n• Email: nitheeshanitha005@gmail.com\n• LinkedIn: linkedin.com/in/nitheeshv2005/\n• GitHub: github.com/NitheeshVenkat\n• WhatsApp: +91 94862 13361`,
  help: `Available commands: skills, japan, surveillance, experience, contact, clear`
};

function appendCliLog(cmd, response) {
  if (!terminalScreen) return;
  const line = document.createElement('div');
  line.className = 'cli-line';
  line.innerHTML = `<span class="cli-prompt">nitheesh@ai-core:~$</span> <span class="cli-cmd">${escapeHtml(cmd)}</span>`;

  const out = document.createElement('div');
  out.className = 'cli-output';
  out.textContent = response;

  terminalScreen.appendChild(line);
  terminalScreen.appendChild(out);
  terminalScreen.scrollTop = terminalScreen.scrollHeight;
  playRetroClick(640, 'square', 0.04, 0.03);
}

function handleTerminalSubmit(e) {
  if (e) e.preventDefault();
  if (!terminalInput) return;
  const val = terminalInput.value.trim().toLowerCase();
  if (!val) return;
  terminalInput.value = '';

  if (val === 'clear') {
    terminalScreen.innerHTML = '';
    appendCliLog('clear', 'Terminal cleared.');
    return;
  }

  const res = terminalData[val] || `Command not found: "${val}". Type "help" for available commands.`;
  appendCliLog(val, res);
}

document.querySelectorAll('.cli-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    const cmd = chip.getAttribute('data-cmd');
    playRetroClick(700, 'square', 0.04, 0.03);
    if (cmd === 'clear') {
      if (terminalScreen) {
        terminalScreen.innerHTML = '';
        appendCliLog('clear', 'Terminal cleared.');
      }
      return;
    }
    const res = terminalData[cmd] || `Unknown: ${cmd}`;
    appendCliLog(cmd, res);
  });
});

// ── 8. TOAST SYSTEM ──
const toastBox = document.getElementById('toast');
function showToast(message) {
  if (!toastBox) return;
  playRetroClick(850, 'square', 0.06, 0.03);
  const toast = document.createElement('div');
  toast.className = 'cna-toast';
  toast.innerHTML = `<span>■</span> <span>${message}</span>`;
  toastBox.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 2600);
}

// ── 9. MOBILE MENU TOGGLE ──
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-dropdown');

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    playRetroClick(600, 'square', 0.04, 0.03);
  });
}
window.closeMobileMenu = function() {
  if (mobileMenu) mobileMenu.classList.remove('open');
};

// ── 10. ACTIVE NAV LINK HIGHLIGHT ──
const navItems = document.querySelectorAll('.header-nav .nav-item');
const trackedSections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  let cur = '';
  trackedSections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) cur = s.id;
  });
  navItems.forEach(item => {
    item.classList.toggle('active', item.getAttribute('href') === '#' + cur);
  });
}, { passive: true });

// ── 12. INTERACTIVE AI LAB & SKILL INSPECTOR ENGINE ──
(function initSkillsLabApp() {
  const canvas = document.getElementById('lab-vision-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const viewport = document.getElementById('lab-screen-viewport');
  const modeTabs = document.querySelectorAll('.lab-tab-btn');
  const hudModeTag = document.getElementById('hud-mode-tag');
  const hudMetricVal = document.getElementById('hud-metric-val');
  const hudInfoText = document.getElementById('hud-info-text');

  const detailIcon = document.getElementById('detail-icon');
  const detailTitle = document.getElementById('detail-title');
  const detailBadge = document.getElementById('detail-badge');
  const detailDesc = document.getElementById('detail-desc');
  const dmProject = document.getElementById('dm-project');
  const dmProficiency = document.getElementById('dm-proficiency');

  const chipsMatrix = document.getElementById('lab-chips-matrix');
  const actionBtn = document.getElementById('lab-trigger-action');
  const cvBtn = document.getElementById('lab-cv-download-btn');
  const soundBtn = document.getElementById('lab-sound-btn');

  let labAudio = true;
  let activeMode = 'vision'; // 'vision' | 'backend' | 'database' | 'japan'
  let activeSkillId = 'YOLOv8';
  let mousePos = { x: -1, y: -1, active: false };
  let scanWave = -1; // scanline sweep progress
  let particles = [];

  // 12 Comprehensive Skills
  const SKILL_DATA = {
    'YOLOv8': {
      name: 'YOLOv8 Vision',
      icon: '🎯',
      category: 'AI / VISION',
      mode: 'vision',
      desc: 'Deep learning model trained for multi-class vehicular detection, density estimation, and high-speed bounding box localization in surveillance CCTV footage.',
      project: 'CIT Smart CCTV Investigation',
      proficiency: 'Advanced (60 FPS Tracking)'
    },
    'OpenCV': {
      name: 'OpenCV',
      icon: '👁️',
      category: 'COMPUTER VISION',
      mode: 'vision',
      desc: 'Video frame pre-processing, adaptive thresholding, morphological transformations, motion tracking, and forensic ROI extraction.',
      project: 'Traffic Analytics Pipeline',
      proficiency: 'Production-Tested'
    },
    'OCR': {
      name: 'Tesseract OCR',
      icon: '🔤',
      category: 'FORENSICS / OCR',
      mode: 'vision',
      desc: 'Automated vehicle license plate alphanumeric string recognition from CCTV video streams across varied lighting and angle distortions.',
      project: 'Number Plate Recognizer',
      proficiency: 'High Precision (98%+)'
    },
    'Python': {
      name: 'Python (3.10+)',
      icon: '🐍',
      category: 'AI & BACKEND',
      mode: 'backend',
      desc: 'Core language for building computer vision pipelines, YOLO inference, PyTorch workflows, and backend Flask REST microservices.',
      project: 'Ramco Systems & CIT Projects',
      proficiency: '2+ Years Daily Production'
    },
    'Flask': {
      name: 'Flask Micro-Framework',
      icon: '⚡',
      category: 'RESTFUL BACKEND',
      mode: 'backend',
      desc: 'Modular RESTful API backends for video upload streaming, vehicle database lookups, challan archives, and conversational NLP agents.',
      project: 'Ramco FAQ Chatbot Backend',
      proficiency: 'Advanced API Design'
    },
    'ReactJS': {
      name: 'React.js',
      icon: '⚛️',
      category: 'FRONTEND UI',
      mode: 'backend',
      desc: 'Component-driven client portals, real-time investigation telemetry, multi-camera grid views, and responsive state architecture.',
      project: 'Investigation Analytics Portal',
      proficiency: 'Modern Hooks / SPA'
    },
    'JavaScript': {
      name: 'JavaScript (ES6+)',
      icon: '📜',
      category: 'FULL-STACK LOGIC',
      mode: 'backend',
      desc: 'Client-side asynchronous fetch pipelines, real-time WebSocket telemetry, interactive animations, and DOM state management.',
      project: 'Interactive Web Platforms',
      proficiency: 'Advanced ES6+ Async'
    },
    'MongoDB': {
      name: 'MongoDB (NoSQL)',
      icon: '🍃',
      category: 'DATABASE / NOSQL',
      mode: 'database',
      desc: 'Document schema design for indexing vehicle registration numbers, case violation archives, traffic fines, and high-speed B-Tree queries.',
      project: 'MongoDB University Certified',
      proficiency: 'High-speed Indexing'
    },
    'SQL': {
      name: 'MySQL / Relational SQL',
      icon: '🗄️',
      category: 'DATABASE / SQL',
      mode: 'database',
      desc: 'Structured database schemas, complex relational join queries, transaction management, and academic relational data modeling.',
      project: 'Relational Store Architecture',
      proficiency: 'ACID / Schema Design'
    },
    'Git': {
      name: 'Git & GitHub',
      icon: '🐙',
      category: 'DEVOPS / CI-CD',
      mode: 'backend',
      desc: 'Version control workflows, continuous integration, branch merging, pull requests, and collaborative code repositories.',
      project: 'GitHub: NitheeshVenkat',
      proficiency: 'Daily Collaborative CI'
    },
    'Tailwind': {
      name: 'Tailwind CSS',
      icon: '🎨',
      category: 'STYLING / UX',
      mode: 'backend',
      desc: 'Component-first utility design systems, dark-mode theming, and responsive UI architecture for dense monitoring dashboards.',
      project: 'AI Surveillance Dashboard UI',
      proficiency: 'Rapid UI Engineering'
    },
  };

  // Audio synthesizers
  function playBeep(freq = 720, type = 'sine', duration = 0.05, gain = 0.025) {
    if (!soundEnabled || !labAudio) return;
    try {
      initAudio();
      if (!audioCtx) return;
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      g.gain.setValueAtTime(gain, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
      osc.connect(g);
      g.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {}
  }

  function playSonarPing() {
    playBeep(880, 'sine', 0.12, 0.04);
    setTimeout(() => playBeep(1320, 'sine', 0.18, 0.03), 60);
  }

  // Audio button listener
  if (soundBtn) {
    soundBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      labAudio = !labAudio;
      soundBtn.textContent = labAudio ? '🔊' : '🔇';
      soundBtn.title = labAudio ? 'Lab Audio ON' : 'Lab Audio OFF';
      if (labAudio) playSonarPing();
    });
  }

  // Populate Skill Chips Matrix
  if (chipsMatrix) {
    chipsMatrix.innerHTML = '';
    Object.keys(SKILL_DATA).forEach(id => {
      const s = SKILL_DATA[id];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `lab-chip ${id === activeSkillId ? 'active' : ''}`;
      btn.id = `lab-chip-${id}`;
      btn.title = `${s.name} (${s.category})`;
      btn.innerHTML = `
        <span class="lab-chip-icon">${s.icon}</span>
        <span class="lab-chip-name">${s.name}</span>
      `;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        selectSkill(id, true);
      });
      btn.addEventListener('mouseenter', () => {
        selectSkill(id, false);
      });
      chipsMatrix.appendChild(btn);
    });
  }

  function selectSkill(id, playSound = false) {
    const s = SKILL_DATA[id];
    if (!s) return;
    activeSkillId = id;

    // Update active chip state
    document.querySelectorAll('.lab-chip').forEach(b => b.classList.remove('active'));
    const curr = document.getElementById(`lab-chip-${id}`);
    if (curr) curr.classList.add('active');

    // Update Details Card
    if (detailIcon) detailIcon.textContent = s.icon;
    if (detailTitle) detailTitle.textContent = s.name;
    if (detailBadge) detailBadge.textContent = s.category;
    if (detailDesc) detailDesc.textContent = s.desc;
    if (dmProject) dmProject.textContent = s.project;
    if (dmProficiency) dmProficiency.textContent = s.proficiency;

    // Switch mode if needed
    if (s.mode !== activeMode) {
      setMode(s.mode, false);
    } else {
      updateHUDTelemetry();
    }

    if (playSound) playBeep(640, 'triangle', 0.04, 0.03);
  }

  function setMode(mode, playSound = true) {
    activeMode = mode;
    modeTabs.forEach(t => {
      t.classList.toggle('active', t.getAttribute('data-mode') === mode);
    });
    updateHUDTelemetry();
    if (playSound) playBeep(780, 'square', 0.05, 0.03);
  }

  modeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const mode = tab.getAttribute('data-mode');
      setMode(mode, true);
    });
  });

  function updateHUDTelemetry() {
    if (!hudModeTag || !hudMetricVal || !hudInfoText) return;
    const s = SKILL_DATA[activeSkillId];

    if (activeMode === 'vision') {
      hudModeTag.textContent = 'MODE: YOLOv8 VISION PIPELINE';
      hudMetricVal.textContent = '60 FPS · 14.2ms';
      hudInfoText.textContent = `Active Vision: [${s.name}] · Vehicular Bounding Boxes & OCR`;
    } else if (activeMode === 'backend') {
      hudModeTag.textContent = 'MODE: FLASK REST MICROSERVICES';
      hudMetricVal.textContent = '200 OK · 18ms';
      hudInfoText.textContent = `Active Endpoint: POST /api/v1/detect -> ${s.name} Pipeline`;
    } else if (activeMode === 'database') {
      hudModeTag.textContent = 'MODE: MONGODB & MYSQL DATA ARCHIVE';
      hudMetricVal.textContent = '4.2ms · B-TREE OK';
      hudInfoText.textContent = `Query: db.violations.find({ skill: "${s.name}" })`;
    } else if (activeMode === 'japan') {
      hudModeTag.textContent = 'MODE: JAPAN BILINGUAL ENGINEER';
      hudMetricVal.textContent = 'JLPT N5 · TOKYO 🇯🇵';
      hudInfoText.textContent = 'ステータス: 面接準備完了 · AI & IT Opportunities in Japan';
    }
  }

  // Interactive Action Button
  if (actionBtn) {
    actionBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      triggerScan();
    });
  }

  function triggerScan() {
    scanWave = 0;
    playSonarPing();
    for (let i = 0; i < 20; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 4,
        vy: (Math.random() - 0.5) * 4,
        color: activeMode === 'japan' ? '#ff758f' : '#00e5a3',
        alpha: 1,
        life: 0.03
      });
    }
    showToast(`Executed ${activeMode.toUpperCase()} diagnostic scan on Nitheesh's stack ⚡`);
  }

  // CV Download Button
  if (cvBtn) {
    cvBtn.addEventListener('click', () => {
      playBeep(880, 'square', 0.1, 0.05);
      showToast('Downloading NITHEESH_V_RESUME.PDF... 💾');
    });
  }

  // Mouse tracking inside viewport
  if (viewport) {
    viewport.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      mousePos.x = (e.clientX - rect.left) * scaleX;
      mousePos.y = (e.clientY - rect.top) * scaleY;
      mousePos.active = true;
    });
    viewport.addEventListener('mouseleave', () => {
      mousePos.active = false;
    });
    viewport.addEventListener('click', () => {
      triggerScan();
    });
  }

  // Simulated visual objects for Vision Mode
  const visionTargets = [
    { x: 35, y: 38, w: 90, h: 48, label: '🚗 CAR: 99.4%', color: '#00e5a3', vx: 0.35, vy: 0.1 },
    { x: 180, y: 50, w: 75, h: 42, label: '🛵 MOTORBIKE: 96.2%', color: '#ffd166', vx: -0.4, vy: 0.15 },
    { x: 110, y: 105, w: 120, h: 36, label: '🔤 TN-09-BK-4092: 98.9%', color: '#38bdf8', vx: 0.2, vy: -0.1 }
  ];

  // Sakura petals for Japan Mode
  const petals = [];
  for (let i = 0; i < 18; i++) {
    petals.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: 0.4 + Math.random() * 0.6,
      vy: 0.6 + Math.random() * 0.8,
      size: 2 + Math.random() * 3,
      rot: Math.random() * Math.PI * 2
    });
  }

  let frameCount = 0;

  // 60FPS Canvas Render Loop
  function renderLab() {
    frameCount++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (activeMode === 'vision') {
      renderVisionMode();
    } else if (activeMode === 'backend') {
      renderBackendMode();
    } else if (activeMode === 'database') {
      renderDatabaseMode();
    } else if (activeMode === 'japan') {
      renderJapanMode();
    }

    // Render interactive scanline wave if active
    if (scanWave >= 0) {
      scanWave += 6;
      ctx.save();
      const grad = ctx.createLinearGradient(0, scanWave - 20, 0, scanWave);
      grad.addColorStop(0, 'rgba(0, 229, 163, 0)');
      grad.addColorStop(0.5, 'rgba(0, 229, 163, 0.4)');
      grad.addColorStop(1, 'rgba(0, 229, 163, 0.9)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, scanWave - 20, canvas.width, 20);

      ctx.strokeStyle = '#00e5a3';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, scanWave);
      ctx.lineTo(canvas.width, scanWave);
      ctx.stroke();
      ctx.restore();

      if (scanWave > canvas.height + 20) scanWave = -1;
    }

    // Render particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.life;
      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, 2, 2);
      ctx.restore();
    }

    // Interactive mouse reticle
    if (mousePos.active) {
      ctx.save();
      ctx.strokeStyle = 'rgba(0, 229, 163, 0.7)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(mousePos.x, mousePos.y, 8, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(mousePos.x - 12, mousePos.y);
      ctx.lineTo(mousePos.x + 12, mousePos.y);
      ctx.moveTo(mousePos.x, mousePos.y - 12);
      ctx.lineTo(mousePos.x, mousePos.y + 12);
      ctx.stroke();

      ctx.fillStyle = '#00e5a3';
      ctx.font = '700 7px monospace';
      ctx.fillText(`X:${Math.round(mousePos.x)} Y:${Math.round(mousePos.y)}`, mousePos.x + 12, mousePos.y - 4);
      ctx.restore();
    }

    requestAnimationFrame(renderLab);
  }

  // Mode 1: Vision Renderer
  function renderVisionMode() {
    // Background dark grid with perspective
    ctx.fillStyle = '#08090a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#14181c';
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 20) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 20) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Moving CCTV scan sweep line
    const sweepY = (frameCount * 1.5) % canvas.height;
    ctx.strokeStyle = 'rgba(0, 229, 163, 0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, sweepY);
    ctx.lineTo(canvas.width, sweepY);
    ctx.stroke();

    // Render Bounding Boxes
    visionTargets.forEach((t) => {
      t.x += t.vx;
      t.y += t.vy;
      if (t.x < 10 || t.x + t.w > canvas.width - 10) t.vx *= -1;
      if (t.y < 20 || t.y + t.h > canvas.height - 20) t.vy *= -1;

      // Box body
      ctx.save();
      ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
      ctx.fillRect(t.x, t.y, t.w, t.h);

      // Corner brackets (YOLO Style)
      ctx.strokeStyle = t.color;
      ctx.lineWidth = 1.5;
      const c = 6;
      ctx.beginPath();
      ctx.moveTo(t.x, t.y + c); ctx.lineTo(t.x, t.y); ctx.lineTo(t.x + c, t.y);
      ctx.moveTo(t.x + t.w - c, t.y); ctx.lineTo(t.x + t.w, t.y); ctx.lineTo(t.x + t.w, t.y + c);
      ctx.moveTo(t.x, t.y + t.h - c); ctx.lineTo(t.x, t.y + t.h); ctx.lineTo(t.x + c, t.y + t.h);
      ctx.moveTo(t.x + t.w - c, t.y + t.h); ctx.lineTo(t.x + t.w, t.y + t.h); ctx.lineTo(t.x + t.w, t.y + t.h - c);
      ctx.stroke();

      // Label banner
      ctx.fillStyle = t.color;
      ctx.fillRect(t.x, t.y - 12, t.w, 12);
      ctx.fillStyle = '#000000';
      ctx.font = '700 7.5px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(t.label, t.x + 3, t.y - 3);

      ctx.restore();
    });
  }

  // Mode 2: Backend Renderer
  function renderBackendMode() {
    ctx.fillStyle = '#0a0a0c';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#22c55e';
    ctx.font = '700 8.5px monospace';
    ctx.textAlign = 'left';

    const lines = [
      '// FLASK REST INFERENCE PIPELINE',
      'const router = Flask.Blueprint("investigation");',
      '@router.route("/api/v1/detect", methods=["POST"])',
      'def process_video_frame():',
      '    frame = request.files["frame"].read()',
      '    detections = yolo_model.predict(frame, conf=0.75)',
      '    plate = tesseract_ocr.extract_license(detections.roi)',
      '    db.violations.insert_one({"plate": plate, "ts": now()})',
      '    return jsonify({"status": 200, "plate": plate})'
    ];

    const offset = Math.floor(frameCount / 40) % 2;
    lines.forEach((line, idx) => {
      const y = 32 + idx * 13.5;
      if (idx === 0) ctx.fillStyle = '#71717a';
      else if (idx === 2 || idx === 8) ctx.fillStyle = '#38bdf8';
      else if (line.includes('yolo_model') || line.includes('tesseract_ocr')) ctx.fillStyle = '#ffd166';
      else ctx.fillStyle = '#a7f3d0';

      ctx.fillText(line, 12, y);
    });

    // Blinking cursor
    if (Math.floor(frameCount / 25) % 2 === 0) {
      ctx.fillStyle = '#00e5a3';
      ctx.fillRect(235, 140, 6, 9);
    }
  }

  // Mode 3: Database Renderer
  function renderDatabaseMode() {
    ctx.fillStyle = '#070b09';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#10b981';
    ctx.font = '700 8.5px monospace';
    ctx.textAlign = 'left';

    const dbLines = [
      '// MONGODB NOSQL & MYSQL SCHEMAS',
      '{',
      '  "_id": ObjectId("6724a981c20fa..."),',
      '  "plate_no": "TN-09-BK-4092",',
      '  "location": "CIT Main Gate / CCTV-04",',
      '  "confidence": 0.994,',
      '  "violation_type": "NO_HELMET",',
      '  "timestamp": ISODate("2026-10-28T15:20:00Z"),',
      '  "mysql_status": "RELATIONAL_SYNC_OK"',
      '}'
    ];

    dbLines.forEach((l, idx) => {
      const y = 30 + idx * 13.5;
      if (idx === 0) ctx.fillStyle = '#71717a';
      else if (l.includes('TN-09-BK-4092')) ctx.fillStyle = '#38bdf8';
      else if (l.includes('0.994')) ctx.fillStyle = '#ffd166';
      else if (l.includes('RELATIONAL_SYNC_OK')) ctx.fillStyle = '#4ade80';
      else ctx.fillStyle = '#e4e4e7';

      ctx.fillText(l, 14, y);
    });
  }

  // Mode 4: Japan Renderer
  function renderJapanMode() {
    ctx.fillStyle = '#110d14';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Falling sakura petals
    petals.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += 0.02;
      if (p.x > canvas.width) p.x = -10;
      if (p.y > canvas.height) p.y = -10;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = 'rgba(255, 183, 197, 0.65)';
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 1.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Japanese Card
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 12px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🇯🇵 日本でのIT・AIキャリア', canvas.width / 2, 45);

    ctx.fillStyle = '#e63946';
    ctx.font = '700 9px monospace';
    ctx.fillText('TARGET: TOKYO / OSAKA · BILINGUAL ENGINEER', canvas.width / 2, 65);

    ctx.fillStyle = '#e4e4e7';
    ctx.font = '500 8.5px monospace';
    ctx.fillText('日本語能力: JLPT N5 勉強中 (Daily Study)', canvas.width / 2, 88);
    ctx.fillText('専門分野: Computer Vision · Python · Full-Stack REST', canvas.width / 2, 106);

    ctx.fillStyle = '#00e5a3';
    ctx.font = '700 8.5px monospace';
    ctx.fillText('ステータス: 面接準備完了 · READY FOR HIRE', canvas.width / 2, 128);
  }

  // Initialize
  selectSkill('YOLOv8', false);
  requestAnimationFrame(renderLab);
})();

// Helper
function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

