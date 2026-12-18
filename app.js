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
  const savedTheme = localStorage.getItem('abm-theme') || 'dark';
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

