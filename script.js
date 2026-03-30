// Professional Portfolio Animations with GSAP
gsap.registerPlugin(ScrollTrigger);

// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
  initCursor();
  initNavbar();
  initHero();
  initParticles();
  initScrollAnimations();
  initProjects();
  initSkills();
  initForm();
  initStats();
});

// Custom Cursor
function initCursor() {
  const cursor = document.createElement('div');
  cursor.classList.add('custom-cursor');
  document.body.appendChild(cursor);
  
  document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.1
    });
  });
}

// Navbar
function initNavbar() {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
  });

  // Highlight active section
  window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (scrollY >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });
    document.querySelectorAll('.nav-menu a').forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === `#${current}`) {
        a.classList.add('active');
      }
    });
  });
}

// Hero Typewriter
function initHero() {
const text = 'Harshit K. Baranwal';
  const typewriter = document.querySelector('.typewriter');
  let i = 0;
  
  function type() {
    if (i < text.length) {
      typewriter.textContent = text.slice(0, i + 1);
      i++;
      setTimeout(type, 100);
    } else {
      // Cursor blink
      gsap.to(typewriter, {
        scale: 1.05,
        duration: 0.5,
        yoyo: true,
        repeat: -1
      });
    }
  }
  type();

  // Hero stagger
  gsap.from('.hero-subtitle', { opacity: 0, y: 30, duration: 1, delay: 2 });
  gsap.from('.hero-buttons .cta-btn', { opacity: 0, scale: 0.8, duration: 0.8, delay: 2.2 });
  gsap.from('.hero-buttons .secondary-btn', { opacity: 0, scale: 0.8, duration: 0.8, delay: 2.4 });
}

// Particles (Simple GSAP particles)
function initParticles() {
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  for (let i = 0; i < 100; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      radius: Math.random() * 2 + 1,
      alpha: Math.random() * 0.5 + 0.2
    });
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 247, 255, ${p.alpha})`;
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy;
      
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

// Scroll Animations
function initScrollAnimations() {
  // Stagger section reveals
  gsap.utils.toArray('section').forEach((section, i) => {
    gsap.from(section.querySelectorAll('.fade-in, .slide-up'), {
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      },
      y: 60,
      opacity: 0,
      duration: 1,
      stagger: 0.1
    });
  });

  // Parallax hero
  gsap.to('.hero', {
    yPercent: -20,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });
}

// Projects - 3D Tilt & Modal
function initProjects() {
  const cards = document.querySelectorAll('.project-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      
      gsap.to(card, {
        rotateX,
        rotateY,
        duration: 0.3
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.3
      });
    });

    // Modal
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const modalId = card.dataset.modal;
      showModal(modalId);
    });
  });

  // Close modal
  document.querySelector('.close').addEventListener('click', hideModal);
  window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) hideModal();
  });
}

function showModal(id) {
  const modal = document.getElementById('modal');
  const modalBody = document.querySelector('.modal-body');
  
    const modals = {
      crime: `
        <h2>Crime Record Management System</h2>
        <img src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=400&fit=crop" alt="Crime System">
        <p>Full-stack DBMS application for efficient crime data management with advanced search and reporting. Real-world deployment success.</p>
        <div style="margin-top: 1rem;">
          <a href="#" class="cta-btn" style="display: inline-block; margin-right: 1rem;">Live Demo</a>
          <a href="#" class="secondary-btn" style="display: inline-block;">Source Code</a>
        </div>
      `,
      powerbi: `
        <h2>Power BI Dashboard</h2>
        <img src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&h=400&fit=crop" alt="Power BI Dashboard">
        <p>Interactive business intelligence dashboard with real-time data visualization, forecasting, and insights.</p>
        <div style="margin-top: 1rem;">
          <a href="#" class="cta-btn" style="display: inline-block; margin-right: 1rem;">View Dashboard</a>
          <a href="#" class="secondary-btn" style="display: inline-block;">Report</a>
        </div>
      `,
      nptel: `
        <h2>NPTEL Introduction to Machine Learning</h2>
        <img src="nptel-ml-cert.jpg" alt="NPTEL ML Certificate" style="max-width:100%; height:auto; border-radius:10px;">
        <p>Completed NPTEL certification course on Machine Learning fundamentals from IIT.</p>
        <div style="margin-top: 1rem;">
          <a href="nptel-ml-cert.jpg" target="_blank" class="cta-btn" style="display: inline-block;">View Certificate</a>
        </div>
      `,
      placeholder: `
        <h2>More Projects Coming Soon</h2>
        <p>Exciting data-driven web apps and dashboards in development.</p>
      `
    };

  
  modalBody.innerHTML = modals[id] || modals.placeholder;
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function hideModal() {
  document.getElementById('modal').style.display = 'none';
  document.body.style.overflow = '';
}

// Skills Progress Bars
function initSkills() {
  const progresses = document.querySelectorAll('.skill-progress');
  
  gsap.utils.toArray(progresses).forEach((bar, i) => {
    const percent = bar.dataset.percent;
    ScrollTrigger.create({
      trigger: bar.parentElement.parentElement,
      start: 'top 80%',
      onEnter: () => {
        gsap.to(bar, {
          width: percent + '%',
          duration: 1.5,
          ease: 'power2.out'
        });
      }
    });
  });
}

// Stats Counters
function initStats() {
  const nums = document.querySelectorAll('.stat-num');
  
  gsap.utils.toArray(nums).forEach(num => {
    const target = parseInt(num.dataset.target);
    ScrollTrigger.create({
      trigger: num.parentElement.parentElement,
      start: 'top 80%',
      onEnter: () => countUp(num, target)
    });
  });
}

function countUp(el, target) {
  let count = 0;
  const increment = target / 50;
  const timer = setInterval(() => {
    count += increment;
    if (count >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(count);
    }
  }, 30);
}

// Contact Form
function initForm() {
  const form = document.querySelector('.contact-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Simulate send
    gsap.to(form.querySelector('button'), {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1
    });
    alert('Message sent! (Demo)');
    form.reset();
  });
}

// Smooth scroll for nav links
document.querySelectorAll('a[href^=\"#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  });
});
