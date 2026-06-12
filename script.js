// ============================================================
// UNIQUE KENNEL — JavaScript Interactions
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ===== NAV SCROLL EFFECT =====
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  });

  // ===== MOBILE BURGER MENU =====
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');

  burger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const isOpen = navLinks.classList.contains('open');
    burger.setAttribute('aria-expanded', isOpen);
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });

  // ===== SMOOTH SCROLL FOR NAV LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navHeight = nav.offsetHeight;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ===== FADE-IN ON SCROLL (IntersectionObserver) =====
  const fadeEls = document.querySelectorAll('.fade-in');
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger children if multiple
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  fadeEls.forEach(el => fadeObserver.observe(el));

  // Auto-trigger fade-in for service cards (staggered)
  const serviceCards = document.querySelectorAll('.service-card');
  const serviceObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 100);
        serviceObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  serviceCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(24px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    serviceObserver.observe(card);
  });

  // ===== PET FILTER TABS (type + location) =====
  const filterTabs = document.querySelectorAll('.filter-tab');
  const locationTabs = document.querySelectorAll('.location-tab');
  const petCards = document.querySelectorAll('.pet-card');

  let activeType = 'all';
  let activeLocation = 'all';

  function applyFilters() {
    petCards.forEach(card => {
      const typeMatch = activeType === 'all' || card.dataset.type === activeType;
      const locationMatch = activeLocation === 'all' || card.dataset.location === activeLocation;
      const show = typeMatch && locationMatch;

      if (show) {
        card.style.display = '';
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        void card.offsetWidth;
        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
      } else {
        card.style.display = 'none';
      }
    });
  }

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeType = tab.dataset.filter;
      applyFilters();
    });
  });

  locationTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      locationTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeLocation = tab.dataset.location;
      applyFilters();
    });
  });

  // ===== CONTACT FORM HANDLER =====
  window.handleFormSubmit = function(e) {
    e.preventDefault();
    const note = document.getElementById('formNote');
    const btn = e.target.querySelector('button[type="submit"]');

    btn.textContent = 'Sending…';
    btn.disabled = true;

    // Simulate send (replace with real backend/EmailJS/Formspree)
    setTimeout(() => {
      note.textContent = '✓ Message sent! We\'ll get back to you shortly.';
      note.style.color = '#22c55e';
      btn.textContent = 'Send Message ✦';
      btn.disabled = false;
      e.target.reset();
    }, 1500);
  };

  // ===== HERO IMAGE SUBTLE PARALLAX =====
  const heroImgMain = document.querySelector('.hero__img--main');
  if (heroImgMain) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (scrollY < window.innerHeight) {
        heroImgMain.style.transform = `translateY(${scrollY * 0.08}px)`;
      }
    });
  }

  // ===== ACTIVE NAV LINK HIGHLIGHT ON SCROLL =====
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav__links a[href^="#"]');

  const activeSectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinkEls.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === `#${entry.target.id}`) {
            link.style.color = 'var(--gold)';
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => activeSectionObserver.observe(s));

});
