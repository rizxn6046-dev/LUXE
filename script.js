/* ========================================
   VOYAGER LUXE — Premium Interactions
   ======================================== */

(function () {
  'use strict';

  // ======================== LOADING SCREEN ========================
  const loadingScreen = document.getElementById('loadingScreen');

  window.addEventListener('load', () => {
    setTimeout(() => {
      loadingScreen.classList.add('hidden');
      document.body.style.overflow = '';
    }, 2500);
  });

  // Prevent scroll during load
  document.body.style.overflow = 'hidden';

  // ======================== CURSOR GLOW ========================
  const cursorGlow = document.getElementById('cursorGlow');
  let cursorX = 0, cursorY = 0;
  let glowX = 0, glowY = 0;

  document.addEventListener('mousemove', (e) => {
    cursorX = e.clientX;
    cursorY = e.clientY;
  });

  function animateCursorGlow() {
    glowX += (cursorX - glowX) * 0.08;
    glowY += (cursorY - glowY) * 0.08;
    cursorGlow.style.left = glowX + 'px';
    cursorGlow.style.top = glowY + 'px';
    requestAnimationFrame(animateCursorGlow);
  }

  // Only enable on desktop
  if (window.matchMedia('(pointer: fine)').matches) {
    animateCursorGlow();
  }

  // ======================== HERO PARTICLES ========================
  const particlesContainer = document.getElementById('heroParticles');

  function createParticles(count) {
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.classList.add('hero-particle');
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDuration = (Math.random() * 8 + 6) + 's';
      particle.style.animationDelay = (Math.random() * 10) + 's';
      particle.style.width = (Math.random() * 2 + 1) + 'px';
      particle.style.height = particle.style.width;
      particle.style.opacity = Math.random() * 0.5 + 0.1;
      particlesContainer.appendChild(particle);
    }
  }

  createParticles(40);

  // ======================== NAVIGATION ========================
  const nav = document.getElementById('mainNav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  // Scroll effect
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  }, { passive: true });

  // Mobile menu toggle
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');

    if (navLinks.classList.contains('open')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ======================== SCROLL REVEAL ANIMATIONS ========================
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Unobserve after revealing to save performance
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -60px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ======================== 3D TILT EFFECT ON CARDS ========================
  const tiltCards = document.querySelectorAll('[data-tilt]');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      card.style.transition = 'transform 0.1s ease-out';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
    });
  });

  // ======================== PARALLAX ON HERO ========================
  const heroOrbs = document.querySelectorAll('.hero-orb');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroHeight = document.querySelector('.hero').offsetHeight;

    if (scrollY < heroHeight) {
      const progress = scrollY / heroHeight;
      heroOrbs.forEach((orb, i) => {
        const speed = (i + 1) * 0.3;
        orb.style.transform = `translateY(${scrollY * speed}px)`;
      });
    }
  }, { passive: true });

  // Mouse parallax on hero
  const heroContent = document.querySelector('.hero-content');

  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelector('.hero').addEventListener('mousemove', (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;

      const moveX = (clientX - innerWidth / 2) / innerWidth * 20;
      const moveY = (clientY - innerHeight / 2) / innerHeight * 20;

      heroOrbs.forEach((orb, i) => {
        const depth = (i + 1) * 0.5;
        orb.style.transform = `translate(${moveX * depth}px, ${moveY * depth}px)`;
      });
    });
  }

  // ======================== TESTIMONIALS AUTO-SCROLL ========================
  const testimonialsTrack = document.getElementById('testimonialsTrack');
  let testimonialScrollPos = 0;
  let testimonialPaused = false;
  let testimonialSpeed = 0.5;

  function autoScrollTestimonials() {
    if (!testimonialPaused) {
      testimonialScrollPos += testimonialSpeed;

      // Reset when reaching halfway (seamless loop)
      const halfScroll = testimonialsTrack.scrollWidth / 2;
      if (testimonialScrollPos >= halfScroll) {
        testimonialScrollPos = 0;
      }

      testimonialsTrack.scrollLeft = testimonialScrollPos;
    }
    requestAnimationFrame(autoScrollTestimonials);
  }

  // Clone testimonial cards for seamless loop
  function setupTestimonialLoop() {
    const cards = testimonialsTrack.querySelectorAll('.testimonial-card');
    cards.forEach(card => {
      const clone = card.cloneNode(true);
      testimonialsTrack.appendChild(clone);
    });
  }

  setupTestimonialLoop();
  autoScrollTestimonials();

  testimonialsTrack.addEventListener('mouseenter', () => { testimonialPaused = true; });
  testimonialsTrack.addEventListener('mouseleave', () => { testimonialPaused = false; });
  testimonialsTrack.addEventListener('touchstart', () => { testimonialPaused = true; }, { passive: true });
  testimonialsTrack.addEventListener('touchend', () => {
    // Resume after a short delay on touch
    setTimeout(() => { testimonialPaused = false; }, 3000);
  });

  // ======================== ANIMATED COUNTERS ========================
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  let statsAnimated = false;

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsAnimated) {
        statsAnimated = true;
        animateCounters();
      }
    });
  }, { threshold: 0.5 });

  const statsSection = document.getElementById('stats');
  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  function animateCounters() {
    statNumbers.forEach(num => {
      const target = parseFloat(num.dataset.target);
      const isDecimal = num.dataset.decimal === 'true';
      const duration = 2000;
      const startTime = performance.now();

      function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out quart
        const eased = 1 - Math.pow(1 - progress, 4);
        const current = target * eased;

        if (isDecimal) {
          num.textContent = current.toFixed(1);
        } else if (target >= 1000) {
          num.textContent = Math.floor(current).toLocaleString() + '+';
        } else {
          num.textContent = Math.floor(current) + '+';
        }

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      }

      requestAnimationFrame(updateCounter);
    });
  }

  // ======================== SMOOTH SCROLL ========================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({
          top: top,
          behavior: 'smooth'
        });
      }
    });
  });

  // ======================== FORM INTERACTIONS ========================
  const bookingForm = document.getElementById('bookingForm');
  const formInputs = document.querySelectorAll('.form-input');

  // Animated focus states
  formInputs.forEach(input => {
    const group = input.closest('.form-group');

    input.addEventListener('focus', () => {
      group.style.transform = 'translateY(-2px)';
      group.style.transition = 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
    });

    input.addEventListener('blur', () => {
      group.style.transform = 'translateY(0)';
    });
  });

  // Form submission
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('submitBooking');
      const originalText = submitBtn.innerHTML;

      submitBtn.innerHTML = '<span style="display:inline-flex;align-items:center;gap:8px;">✓ Inquiry Sent!</span>';
      submitBtn.style.background = 'linear-gradient(135deg, #3db8a4, #2da892)';

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = '';
        bookingForm.reset();
      }, 3000);
    });
  }

  // ======================== NAV LINK ACTIVE STATE ========================
  const sections = document.querySelectorAll('section[id]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        document.querySelectorAll('.nav-links a').forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.style.color = 'var(--accent-gold)';
          } else {
            link.style.color = '';
          }
        });
      }
    });
  }, {
    threshold: 0.3,
    rootMargin: '-80px 0px 0px 0px'
  });

  sections.forEach(section => sectionObserver.observe(section));

  // ======================== PERFORMANCE: REDUCE MOTION ========================
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.hero-particle').forEach(p => p.remove());
    document.querySelectorAll('[style*="animation"]').forEach(el => {
      el.style.animation = 'none';
    });
  }

})();
