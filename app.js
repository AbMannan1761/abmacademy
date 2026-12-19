// Embedded course database fallback for local 'file:///' execution to prevent CORS policy block
const EMBEDDED_COURSES = [
  {
    "id": "eee-communication",
    "title": "EEE Communication System & PCM Study Guide",
    "description": "Interactive study guide and real-time simulator for sampling, Nyquist rate, SQNR, companding, and PCM calculations tailored for EEE job preparation.",
    "category": "EEE Engineering",
    "level": "Advanced",
    "duration": "15 Hours",
    "lessons": 12,
    "rating": 4.9,
    "students": 1420,
    "price": "Free",
    "badge": "Interactive E-Book",
    "image": "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=600&q=80",
    "link": "./book/EEE job preparation/index.html"
  },
  {
    "id": "web-design-development",
    "title": "Web Design & Development (WDD) Masterclass",
    "description": "Learn modern web development from HTML/CSS to responsive UI design, frontend frameworks, and hosting workflows with real-world projects.",
    "category": "Software Engineering",
    "level": "Beginner to Intermediate",
    "duration": "36 Hours",
    "lessons": 24,
    "rating": 4.8,
    "students": 980,
    "price": "৳১২,৫০০",
    "badge": "Best Seller",
    "image": "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80",
    "link": "./course_dashboard/docs/index.html"
  },
  {
    "id": "ai-machine-learning",
    "title": "Artificial Intelligence & Practical Machine Learning",
    "description": "Dive deep into neural networks, supervised learning, and predictive models using Python, complete with video lectures and interactive datasets.",
    "category": "Advanced Tech",
    "level": "Intermediate",
    "duration": "45 Hours",
    "lessons": 30,
    "rating": 4.95,
    "students": 750,
    "price": "৳১৫,০০০",
    "badge": "Video Lessons",
    "image": "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=600&q=80",
    "link": "./ai course/1.1 vedio.mp4"
  },
  {
    "id": "diploma-eece",
    "title": "Diploma in Electrical & Electronic Engineering (EECE)",
    "description": "Comprehensive academic support, notes, and preparation resources for Diploma in EEE students, covering core electrical engineering principles.",
    "category": "EEE Engineering",
    "level": "Academic",
    "duration": "60 Hours",
    "lessons": 40,
    "rating": 4.85,
    "students": 2100,
    "price": "৳৮,০০০",
    "badge": "Academic Guide",
    "image": "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80",
    "link": "./Diploma engineering Course/Engineering - EECE.docx"
  },
  {
    "id": "soft-skills-ict",
    "title": "Professional Soft Skills & ICT Career Guide",
    "description": "Master essential communication, workplace collaboration, problem solving, and global ICT competency standards to excel in the tech industry.",
    "category": "Career Growth",
    "level": "General",
    "duration": "12 Hours",
    "lessons": 10,
    "rating": 4.7,
    "students": 1150,
    "price": "Free",
    "badge": "Standard PDFs",
    "image": "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
    "link": "./soft skill/CBC-ICT-DMF-L3-BN-V1.pdf"
  },
  {
    "id": "digital-marketing",
    "title": "Digital Marketing Success Masterclass",
    "description": "Learn search engine optimization (SEO), YouTube marketing, Google Ads, Tag Manager (GTM), and freelancing strategies with hands-on projects.",
    "category": "Career Growth",
    "level": "Beginner to Advanced",
    "duration": "24 Hours",
    "lessons": 8,
    "rating": 4.85,
    "students": 1200,
    "price": "৳১০,০০০",
    "badge": "New Course",
    "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
    "link": "./course/digital-marketing/index.html"
  }
];

let courses = [...EMBEDDED_COURSES];
let activeCategory = 'All';
let searchQuery = '';

// DOM Elements
const coursesGrid = document.getElementById('courses-grid');
const searchInput = document.getElementById('search-input');
const categoryFilters = document.getElementById('category-filters');
const themeToggleBtn = document.getElementById('theme-toggle');
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');
const contactForm = document.getElementById('contact-form');
const toastNotification = document.getElementById('toast-notification');
const testimonialTrack = document.getElementById('testimonial-track');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  highlightActiveLink();
  setupMobileMenu();
  
  // Conditionally load features based on their existence in the DOM
  if (coursesGrid) {
    loadCoursesData();
  }
  if (testimonialTrack) {
    setupTestimonials();
  }
  if (contactForm) {
    setupContactForm();
  }

  // Playful Study-Mood Activities & Mascot
  initXPSystem();
  setupMascotBuddy();
  setupFocusTimer();
  setupBrainQuiz();
  setupStudyGoals();
});

// Load Course Data (with CORS failure fallback)
async function loadCoursesData() {
  if (window.location.protocol === 'file:') {
    console.log('Running locally via file://. Using embedded course database.');
    renderCourses();
    setupFilterButtons();
    setupSearchInput();
    return;
  }

  try {
    const response = await fetch('courses.json');
    if (!response.ok) throw new Error('Failed to load courses.json');
    courses = await response.json();
    console.log('Successfully fetched courses from server database.');
  } catch (error) {
    console.warn('Could not fetch courses.json. Falling back to embedded database.', error);
    courses = [...EMBEDDED_COURSES];
  } finally {
    renderCourses();
    setupFilterButtons();
    setupSearchInput();
  }
}

// Render Course Cards
function renderCourses() {
  if (!coursesGrid) return;
  coursesGrid.innerHTML = '';
  
  const isHomePage = !searchInput; // If there is no search bar, we assume it's the home page preview grid

  const filtered = courses.filter(course => {
    const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          course.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // If on homepage, limit to the first 3 courses
  const displayList = isHomePage ? filtered.slice(0, 3) : filtered;

  if (displayList.length === 0) {
    coursesGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-secondary);">
        <i class="fa-solid fa-magnifying-glass" style="font-size: 3rem; margin-bottom: 16px; opacity: 0.5;"></i>
        <h3>কোনো কোর্স খুঁজে পাওয়া যায়নি</h3>
        <p style="margin-top: 8px;">অন্য কোনো কিওয়ার্ড বা ক্যাটাগরি ব্যবহার করে অনুসন্ধান করুন।</p>
      </div>
    `;
    return;
  }

  displayList.forEach(course => {
    const isFree = course.price.toLowerCase() === 'free';
    const card = document.createElement('div');
    card.className = 'course-card';
    card.innerHTML = `
      <div class="course-image-wrapper">
        <img class="course-image" src="${course.image}" alt="${course.title}" loading="lazy">
        ${course.badge ? `<span class="course-badge">${course.badge}</span>` : ''}
      </div>
      <div class="course-content">
        <div class="course-meta">
          <span class="course-category">${course.category}</span>
          <span class="course-level">${course.level}</span>
        </div>
        <h3 class="course-title">${course.title}</h3>
        <p class="course-desc">${course.description}</p>
        <div class="course-info-row">
          <div class="course-info-item">
            <i class="fa-regular fa-clock"></i>
            <span>${course.duration}</span>
          </div>
          <div class="course-info-item">
            <i class="fa-solid fa-book-open"></i>
            <span>${course.lessons} টি লেসন</span>
          </div>
          <div class="course-info-item">
            <i class="fa-solid fa-star" style="color: #fbbf24;"></i>
            <span style="font-weight: 700;">${course.rating}</span>
          </div>
        </div>
        <div class="course-footer">
          <div class="course-price ${isFree ? 'free' : ''}">
            ${course.price}
          </div>
          <a href="${course.link}" class="course-btn" ${course.link !== '#' ? 'target="_blank"' : ''}>
            ${isFree ? 'অ্যাক্সেস করুন' : 'কোর্স কিনুন'}
            <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.75rem;"></i>
          </a>
        </div>
      </div>
    `;
    coursesGrid.appendChild(card);
  });
}

// Setup Category Filter Buttons (only if container exists)
function setupFilterButtons() {
  if (!categoryFilters) return;
  
  const categories = ['All', ...new Set(courses.map(c => c.category))];
  
  categoryFilters.innerHTML = '';
  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = `filter-btn ${cat === activeCategory ? 'active' : ''}`;
    btn.textContent = cat === 'All' ? 'সব কোর্স' : cat;
    btn.setAttribute('data-category', cat);
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = cat;
      renderCourses();
    });
    categoryFilters.appendChild(btn);
  });
}

// Setup Search Input Event Listener (only if exists)
function setupSearchInput() {
  if (!searchInput) return;
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderCourses();
  });
}

// Initialize Theme switching logic across all pages
function initTheme() {
  const savedTheme = localStorage.getItem('abm-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('abm-theme', newTheme);
      
      const icon = themeToggleBtn.querySelector('i');
      if (icon) {
        icon.style.transform = 'rotate(180deg)';
        setTimeout(() => {
          icon.style.transform = 'rotate(0deg)';
        }, 200);
      }
    });
  }
}

// Dynamic highlights for the current page link in navbar
function highlightActiveLink() {
  if (!navLinks) return;
  const path = window.location.pathname;
  const filename = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
  
  const links = navLinks.querySelectorAll('a');
  links.forEach(link => {
    const href = link.getAttribute('href');
    link.classList.remove('active');
    
    // Exact match for file path, e.g. "explore-courses.html"
    if (href === filename) {
      link.classList.add('active');
    }
    // Handle home fallback
    else if (filename === 'index.html' && href === 'index.html') {
      link.classList.add('active');
    }
  });
}

// Mobile Hamburger Menu Trigger
function setupMobileMenu() {
  if (!menuBtn || !navLinks) return;
  
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-active');
    const icon = menuBtn.querySelector('i');
    if (navLinks.classList.contains('mobile-active')) {
      icon.className = 'fa-solid fa-xmark';
    } else {
      icon.className = 'fa-solid fa-bars';
    }
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('mobile-active');
      menuBtn.querySelector('i').className = 'fa-solid fa-bars';
    });
  });
}

// Testimonials Slider Animation
function setupTestimonials() {
  const slides = Array.from(testimonialTrack.children);
  const dotContainer = document.getElementById('testimonial-dots');
  
  if (slides.length <= 1 || !dotContainer) return;

  dotContainer.innerHTML = '';
  slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.className = `dot ${index === 0 ? 'active' : ''}`;
    dot.addEventListener('click', () => goToSlide(index));
    dotContainer.appendChild(dot);
  });

  let currentSlideIndex = 0;
  let slideInterval = setInterval(nextSlide, 5000);

  function goToSlide(index) {
    currentSlideIndex = index;
    testimonialTrack.style.transform = `translateX(-${index * 100}%)`;
    
    const dots = Array.from(dotContainer.children);
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === index);
    });
    
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 5000);
  }

  function nextSlide() {
    let nextIndex = currentSlideIndex + 1;
    if (nextIndex >= slides.length) nextIndex = 0;
    goToSlide(nextIndex);
  }
}

// Toast Popup & Form Submission
function setupContactForm() {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (toastNotification) {
      toastNotification.classList.add('show');
      contactForm.reset();
      
      setTimeout(() => {
        toastNotification.classList.remove('show');
      }, 4000);
    }
  });
}

// =========================================================================
// PLAYFUL STUDY-MOOD ACTIVITIES, MASCOT & GAMIFICATION (XP + CONFETTI)
// =========================================================================

let userXP = parseInt(localStorage.getItem('abm-xp') || '0', 10);

function initXPSystem() {
  updateXPUI(false);
  const xpPill = document.getElementById('xp-pill');
  if (xpPill) {
    xpPill.addEventListener('click', (e) => {
      launchConfetti(e.clientX, e.clientY, 18);
      const hub = document.getElementById('study-hub');
      if (hub) hub.scrollIntoView({ behavior: 'smooth' });
    });
  }
}

function addXP(points, originEl) {
  userXP += points;
  localStorage.setItem('abm-xp', String(userXP));
  updateXPUI(true);
  playCuteChime();

  if (originEl) {
    const rect = originEl.getBoundingClientRect();
    launchConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 22);
  }
}

function updateXPUI(animate) {
  const xpCount = document.getElementById('xp-count');
  const xpPill = document.getElementById('xp-pill');
  if (xpCount) xpCount.textContent = userXP;
  if (animate && xpPill) {
    xpPill.classList.remove('pop');
    void xpPill.offsetWidth;
    xpPill.classList.add('pop');
  }
}

function launchConfetti(x, y, count = 20) {
  const colors = ['#ffd93d', '#ff6b6b', '#2ed573', '#00cec9', '#6c5ce7', '#ff85c0'];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    const angle = Math.random() * Math.PI * 2;
    const dist = 50 + Math.random() * 110;
    piece.style.left = `${x}px`;
    piece.style.top = `${y}px`;
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    piece.style.setProperty('--dy', `${Math.sin(angle) * dist - 40}px`);
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 1150);
  }
}

function playCuteChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(523.25, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(783.99, ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.26);
  } catch (_) {}
}

// 1. Clickable Cartoon Study Mascot ("অ্যাবি")
function setupMascotBuddy() {
  const card = document.getElementById('mascot-card');
  const speech = document.getElementById('mascot-speech');
  if (!card || !speech) return;

  const quotes = [
    'দারুণ! প্রতিদিন মাত্র ২৫ মিনিট মন দিয়ে পড়লেই তুমি সবার চেয়ে এগিয়ে থাকবে! 🚀',
    'কঠিন টপিক দেখে ভয় পেও না—ছোট ছোট ভাগ করে শিখলে সবই সহজ! 💡',
    'নিচে গিয়ে ১ মিনিটের ব্রেইন কুইজটা খেলো তো, দেখি কত XP পাও! ⚡',
    'পানি খেয়ে নাও, সোজা হয়ে বসো—এখন সুপার স্টাডি মোড অন! 💧📚',
    'ভুল করলে মন খারাপ করো না—প্রতিটা ভুলই নতুন কিছু শেখার সিঁড়ি! 🌟',
    'তুমি পারবেই! আজকের স্টাডি টার্গেট থেকে অন্তত ১টা টাস্ক টিক দাও! ✅',
    'হাই বন্ধু! 👋 আমি অ্যাবি! চলো আজ দারুণ কিছু শিখি!'
  ];
  let quoteIdx = 0;

  card.addEventListener('click', () => {
    speech.innerHTML = quotes[quoteIdx];
    quoteIdx = (quoteIdx + 1) % quotes.length;
    card.classList.remove('bounce');
    void card.offsetWidth;
    card.classList.add('bounce');
    addXP(2, card);
  });
}

// 2. Focus Pomodoro Timer
function setupFocusTimer() {
  const display = document.getElementById('timer-display');
  const startBtn = document.getElementById('timer-start-btn');
  const resetBtn = document.getElementById('timer-reset-btn');
  const statusEl = document.getElementById('timer-status');
  const presetBtns = document.querySelectorAll('.preset-btn');
  if (!display || !startBtn || !resetBtn) return;

  let totalSeconds = 25 * 60;
  let remainingSeconds = totalSeconds;
  let timerId = null;

  function renderTime() {
    const mins = String(Math.floor(remainingSeconds / 60)).padStart(2, '0');
    const secs = String(remainingSeconds % 60).padStart(2, '0');
    display.textContent = `${mins}:${secs}`;
  }

  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      clearInterval(timerId);
      timerId = null;
      presetBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const mins = parseInt(btn.getAttribute('data-minutes'), 10);
      totalSeconds = mins * 60;
      remainingSeconds = totalSeconds;
      startBtn.textContent = '▶ শুরু করুন';
      statusEl.textContent = mins === 5
        ? 'ছোট্ট ৫ মিনিটের ফ্রেশ ব্রেক! চোখ ও মন রিল্যাক্স করুন ☕'
        : `চলুন ${mins} মিনিট একদম মনোযোগ দিয়ে পড়ি! 💪`;
      renderTime();
    });
  });

  startBtn.addEventListener('click', () => {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
      startBtn.textContent = '▶ আবার শুরু';
      statusEl.textContent = 'টাইমার পজ করা হয়েছে ⏸️';
      return;
    }

    startBtn.textContent = '⏸ পজ করুন';
    statusEl.textContent = '🔥 ফোকাস মোড চালু! এখন শুধুই পড়াশোনা...';
    timerId = setInterval(() => {
      remainingSeconds--;
      renderTime();
      if (remainingSeconds <= 0) {
        clearInterval(timerId);
        timerId = null;
        startBtn.textContent = '▶ শুরু করুন';
        statusEl.textContent = '🎉 সাবাশ! সেশন সম্পন্ন হয়েছে! +১৫ XP অর্জন!';
        addXP(15, display);
      }
    }, 1000);
  });

  resetBtn.addEventListener('click', () => {
    clearInterval(timerId);
    timerId = null;
    remainingSeconds = totalSeconds;
    startBtn.textContent = '▶ শুরু করুন';
    statusEl.textContent = 'টাইমার রিসেট হয়েছে—নতুন উদ্যমে শুরু করুন! ✨';
    renderTime();
  });
}

// 3. Quick Brain Challenge Quiz
function setupBrainQuiz() {
  const qEl = document.getElementById('quiz-question');
  const optsEl = document.getElementById('quiz-options');
  const feedbackEl = document.getElementById('quiz-feedback');
  const counterEl = document.getElementById('quiz-counter');
  const nextBtn = document.getElementById('quiz-next-btn');
  if (!qEl || !optsEl || !nextBtn) return;

  const questions = [
    {
      q: 'Nyquist Rate অনুযায়ী স্যাম্পলিং ফ্রিকোয়েন্সি (fs) সর্বোচ্চ ফ্রিকোয়েন্সির (fm) কত গুণ হতে হয়?',
      opts: ['সমান (fs = fm)', 'কমপক্ষে ২ গুণ (2fm)', 'অর্ধেক (0.5fm)', '৫ গুণ (5fm)'],
      ans: 1
    },
    {
      q: 'HTML-এ একটি লিংক (Hyperlink) তৈরি করতে কোন ট্যাগ ব্যবহার করা হয়?',
      opts: ['<link>', '<a>', '<href>', '<url>'],
      ans: 1
    },
    {
      q: 'কম্পিউটারের বাইনারি সংখ্যা পদ্ধতিতে কোন দুটি অঙ্ক ব্যবহৃত হয়?',
      opts: ['১ এবং ২', '০ এবং ১', '০ এবং ৯', 'A এবং B'],
      ans: 1
    },
    {
      q: 'ওহমের সূত্র (Ohm’s Law) নিচের কোনটি?',
      opts: ['V = I × R', 'P = V / I', 'R = V × I', 'I = V × R'],
      ans: 0
    },
    {
      q: 'AI ও মেশিন লার্নিং-এ সবচেয়ে জনপ্রিয় প্রোগ্রামিং ভাষা কোনটি?',
      opts: ['HTML', 'CSS', 'Python', 'SQL'],
      ans: 2
    }
  ];

  const bnDigits = ['১', '২', '৩', '৪', '৫'];
  let idx = 0;
  let answered = false;

  function loadQuestion() {
    answered = false;
    const item = questions[idx];
    qEl.textContent = item.q;
    counterEl.textContent = `প্রশ্ন ${bnDigits[idx] || (idx + 1)}/${bnDigits[questions.length - 1] || questions.length}`;
    feedbackEl.textContent = 'সঠিক উত্তর দিলে +১০ XP! 🌟';
    optsEl.innerHTML = '';

    item.opts.forEach((optText, i) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt-btn';
      btn.textContent = optText;
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const allBtns = optsEl.querySelectorAll('.quiz-opt-btn');
        allBtns.forEach(b => (b.disabled = true));

        if (i === item.ans) {
          btn.classList.add('correct');
          feedbackEl.textContent = '🎉 দারুণ! একদম সঠিক উত্তর! (+১০ XP)';
          addXP(10, btn);
        } else {
          btn.classList.add('wrong');
          allBtns[item.ans].classList.add('correct');
          feedbackEl.textContent = '😅 প্রায় হয়ে গিয়েছিল! সবুজটা সঠিক উত্তর।';
        }
      });
      optsEl.appendChild(btn);
    });
  }

  nextBtn.addEventListener('click', () => {
    idx = (idx + 1) % questions.length;
    loadQuestion();
  });

  loadQuestion();
}

// 4. Daily Study Goals Checklist & Mood Meter
function setupStudyGoals() {
  const listEl = document.getElementById('goal-list');
  const inputEl = document.getElementById('goal-input');
  const addBtn = document.getElementById('goal-add-btn');
  const moodBar = document.getElementById('mood-bar-fill');
  const moodPercent = document.getElementById('mood-percent');
  const moodText = document.getElementById('mood-emoji-text');
  if (!listEl || !inputEl || !addBtn) return;

  const defaultGoals = [
    { text: 'আজ অন্তত ১টি লেসন মন দিয়ে শেষ করব 📚', done: false },
    { text: '২৫ মিনিট ফোকাস টাইমার দিয়ে পড়ব ⏱️', done: false },
    { text: 'ব্রেইন কুইজে ৩টি সঠিক উত্তর দেব ⚡', done: false }
  ];

  let goals = defaultGoals;
  try {
    const saved = JSON.parse(localStorage.getItem('abm-study-goals') || 'null');
    if (Array.isArray(saved) && saved.length > 0) goals = saved;
  } catch (_) {}

  function saveGoals() {
    localStorage.setItem('abm-study-goals', JSON.stringify(goals));
  }

  function updateMoodMeter() {
    const total = goals.length || 1;
    const doneCount = goals.filter(g => g.done).length;
    const pct = Math.min(100, Math.round(25 + (doneCount / total) * 75));
    if (moodBar) moodBar.style.width = `${pct}%`;
    if (moodPercent) moodPercent.textContent = `${pct}%`;
    if (moodText) {
      if (doneCount === 0) moodText.textContent = '🙂 ওয়ার্ম-আপ মোড';
      else if (doneCount < total) moodText.textContent = '🔥 দারুণ স্টাডি মুড!';
      else moodText.textContent = '🚀 সুপার জিনিয়াস মোড!';
    }
  }

  function renderGoals() {
    listEl.innerHTML = '';
    goals.forEach((goal, i) => {
      const li = document.createElement('li');
      li.className = `goal-item ${goal.done ? 'done' : ''}`;
      li.innerHTML = `<input type="checkbox" ${goal.done ? 'checked' : ''}><span>${goal.text}</span>`;
      li.addEventListener('click', (e) => {
        if (e.target.tagName !== 'INPUT') {
          const cb = li.querySelector('input');
          cb.checked = !cb.checked;
        }
        const wasDone = goals[i].done;
        goals[i].done = !wasDone;
        saveGoals();
        renderGoals();
        if (!wasDone) addXP(5, li);
      });
      listEl.appendChild(li);
    });
    updateMoodMeter();
  }

  function addGoal() {
    const text = inputEl.value.trim();
    if (!text) return;
    goals.push({ text, done: false });
    inputEl.value = '';
    saveGoals();
    renderGoals();
  }

  addBtn.addEventListener('click', addGoal);
  inputEl.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addGoal();
  });

  renderGoals();
}

