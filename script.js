/* ============================================
   Portfolio Enzo Morelli — script.js
   ============================================ */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ── Navbar & Back To Top ──────────────────────
const navbar = document.getElementById('navbar');
const burger = document.getElementById('navBurger');
const navLinks = document.getElementById('navLinks');
const links = document.querySelectorAll('.nav-link');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbar?.classList.toggle('scrolled', y > 40);
  backToTop?.classList.toggle('show', y > 450);
  updateActiveLink();
}, { passive: true });

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
});

burger?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(open));
  const spans = burger.querySelectorAll('span');
  if (open) {
    spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

links.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger?.setAttribute('aria-expanded', 'false');
    burger?.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  if (sections.length === 0) return;
  const scrollY = window.scrollY + 130;
  let current = 'accueil';
  sections.forEach(sec => {
    if (scrollY >= sec.offsetTop) current = sec.id;
  });
  links.forEach(link => {
    if (!link.dataset.section) return;
    link.classList.toggle('active', link.dataset.section === current);
  });
}

// ── Typed Role Subtitle ───────────────────────
(function initTypedRole() {
  const target = document.getElementById('typedRole');
  if (!target || prefersReducedMotion) return;

  const roles = [
    'Réseaux électriques & Énergie',
    'Alternant Études & Projets @ RTE',
    'Automatisme & Embarqué GEII'
  ];

  let roleIdx = 0;
  let charIdx = roles[0].length;
  let deleting = true;

  function tick() {
    const word = roles[roleIdx];
    if (deleting) {
      charIdx--;
      target.textContent = word.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, 28);
    } else {
      charIdx++;
      target.textContent = word.slice(0, charIdx);
      if (charIdx === word.length) {
        deleting = true;
        setTimeout(tick, 2400);
        return;
      }
      setTimeout(tick, 52);
    }
  }

  setTimeout(tick, 2000);
})();

// ── Hero Canvas (Electrical Grid / Circuit Network) ──
(function initCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles;
  const mouse = { x: -9999, y: -9999 };

  const cfg = {
    count: window.innerWidth < 768 ? 35 : 68,
    maxDist: 145,
    speed: 0.35,
    radius: 1.8,
    colorA: '2,132,199',   // electric blue
    colorB: '20,184,166',  // energy teal
  };

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function rand(min, max) { return Math.random() * (max - min) + min; }

  function createParticles() {
    particles = Array.from({ length: cfg.count }, () => ({
      x: rand(0, W),
      y: rand(0, H),
      vx: rand(-cfg.speed, cfg.speed),
      vy: rand(-cfg.speed, cfg.speed),
      color: Math.random() > 0.45 ? cfg.colorA : cfg.colorB,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    particles.forEach(p => {
      if (!prefersReducedMotion) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      }
    });

    for (let i = 0; i < particles.length; i++) {
      const pi = particles[i];

      // Connect to mouse pointer
      const mdx = pi.x - mouse.x;
      const mdy = pi.y - mouse.y;
      const mdist = Math.hypot(mdx, mdy);
      if (mdist < 170) {
        const mAlpha = (1 - mdist / 170) * 0.35;
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${cfg.colorA},${mAlpha})`;
        ctx.lineWidth = 1;
        ctx.moveTo(pi.x, pi.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }

      for (let j = i + 1; j < particles.length; j++) {
        const pj = particles[j];
        const dist = Math.hypot(pi.x - pj.x, pi.y - pj.y);
        if (dist < cfg.maxDist) {
          const alpha = (1 - dist / cfg.maxDist) * 0.22;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${pi.color},${alpha})`;
          ctx.lineWidth = 0.85;
          ctx.moveTo(pi.x, pi.y);
          ctx.lineTo(pj.x, pj.y);
          ctx.stroke();
        }
      }
    }

    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, cfg.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color},0.55)`;
      ctx.fill();
    });

    if (!prefersReducedMotion) {
      requestAnimationFrame(draw);
    }
  }

  window.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  window.addEventListener('resize', resize);
  resize();
  createParticles();
  draw();
})();

// ── Modals ────────────────────────────────────
const modalOverlays = document.querySelectorAll('.modal-overlay');
const modalBtns = document.querySelectorAll('[data-modal]');

function openModal(id) {
  const overlay = document.getElementById(id);
  if (!overlay) return;
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  const closeBtn = overlay.querySelector('.modal-close');
  if (closeBtn) setTimeout(() => closeBtn.focus(), 50);
}

function closeModal(overlay) {
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

modalBtns.forEach(btn => {
  btn.addEventListener('click', () => openModal(btn.dataset.modal));
});

modalOverlays.forEach(overlay => {
  overlay.querySelector('.modal-close')?.addEventListener('click', () => closeModal(overlay));
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal(overlay);
  });
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    modalOverlays.forEach(overlay => {
      if (overlay.classList.contains('active')) closeModal(overlay);
    });
  }
});

// ── Reveal on Scroll (IntersectionObserver) ───
(function initReveal() {
  const revealEls = document.querySelectorAll(
    '.section-header, .geii-exp-card, .project-card, .skill-card, .softskill-item, .activite-bloc, .activite-feature-card, .contact-card, .timeline-item, .contact-cta-card, .sport-card'
  );

  if (prefersReducedMotion) {
    revealEls.forEach(el => el.classList.add('visible'));
    return;
  }

  revealEls.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = ((i % 4) * 85) + 'ms';
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  revealEls.forEach(el => observer.observe(el));
})();

// ── Smooth Counter Animation for Hero Stats ───
(function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.textContent, 10);
      const suffix = el.dataset.suffix || '';
      if (Number.isNaN(target)) return;

      if (prefersReducedMotion) {
        el.textContent = target + suffix;
        observer.unobserve(el);
        return;
      }

      let current = 0;
      const duration = 700;
      const start = performance.now();

      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        current = Math.round(eased * target);
        el.textContent = current + suffix;
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = target + suffix;
        }
      }

      requestAnimationFrame(step);
      observer.unobserve(el);
    });
  }, { threshold: 0.4 });

  counters.forEach(c => observer.observe(c));
})();

// ── Scroll Progress Bar ───────────────────────
(function initScrollProgress() {
  const bar = document.createElement('div');
  bar.id = 'scroll-progress';
  document.body.prepend(bar);

  window.addEventListener('scroll', () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? (window.scrollY / docH) * 100 : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
})();

// ── 3D Tilt on Cards (Desktop pointer) ────────
(function initTilt() {
  if (prefersReducedMotion || window.matchMedia('(pointer: coarse)').matches) return;

  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotX = ((y - cy) / cy) * -4;
      const rotY = ((x - cx) / cx) * 4;
      card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s cubic-bezier(0.22,1,0.36,1), box-shadow 0.3s ease, border-color 0.3s ease';
      setTimeout(() => { card.style.transition = ''; }, 500);
    });
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'box-shadow 0.3s ease, border-color 0.3s ease';
    });
  });
})();

// ── Carousel Boxe (Buttons + Dots + Autoplay + Swipe) ──
let currentSlide = 0;
let carouselTimer = null;

function renderCarousel() {
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.carousel-dot');
  if (!slides || slides.length === 0) return;

  slides.forEach(slide => slide.classList.remove('slide-active', 'slide-next', 'slide-prev'));
  dots.forEach((dot, idx) => dot.classList.toggle('active', idx === currentSlide));

  const nextSlide = (currentSlide + 1) % slides.length;
  const prevSlide = (currentSlide - 1 + slides.length) % slides.length;

  slides[currentSlide].classList.add('slide-active');
  slides[nextSlide].classList.add('slide-next');
  slides[prevSlide].classList.add('slide-prev');
}

function moveCarousel(dir) {
  const slides = document.querySelectorAll('.carousel-slide');
  if (!slides || slides.length === 0) return;
  currentSlide = (currentSlide + dir + slides.length) % slides.length;
  renderCarousel();
}

function goToSlide(index) {
  const slides = document.querySelectorAll('.carousel-slide');
  if (!slides || slides.length === 0) return;
  currentSlide = (index + slides.length) % slides.length;
  renderCarousel();
}

(function initCarouselEnhancements() {
  const carousel = document.querySelector('.sport-carousel');
  if (!carousel) return;

  let touchStartX = 0;
  carousel.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  carousel.addEventListener('touchend', e => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 40) moveCarousel(diff < 0 ? 1 : -1);
  }, { passive: true });

  if (!prefersReducedMotion) {
    const startAuto = () => {
      clearInterval(carouselTimer);
      carouselTimer = setInterval(() => moveCarousel(1), 4500);
    };
    const stopAuto = () => clearInterval(carouselTimer);

    carousel.addEventListener('mouseenter', stopAuto);
    carousel.addEventListener('mouseleave', startAuto);
    startAuto();
  }
})();

// ── Médiathèque Tabs & Lightbox & Filtres ─────
(function initMediatheques() {
  document.querySelectorAll('[data-mediatheque]').forEach(btn => {
    btn.addEventListener('click', () => {
      const panelId = btn.dataset.mediatheque;
      const panel = document.getElementById(panelId);
      if (!panel) return;

      const isOpen = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isOpen));

      if (isOpen) {
        panel.classList.remove('open');
        panel.hidden = true;
        panel.querySelectorAll('video').forEach(v => v.pause());
      } else {
        panel.hidden = false;
        panel.classList.add('open');
        if (panelId === 'media-sport') renderCarousel();
      }
    });
  });

  // Subpage experience filter tabs
  const filterTabs = document.querySelectorAll('[data-exp-filter]');
  const expCards = document.querySelectorAll('.geii-exp-stack .geii-exp-card');
  if (filterTabs.length > 0 && expCards.length > 0) {
    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const filter = tab.dataset.expFilter;
        filterTabs.forEach(t => t.classList.toggle('active', t === tab));
        expCards.forEach(card => {
          const match = filter === 'all' || card.dataset.expType === filter;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  // Lightbox for photos
  const lbOverlay = document.getElementById('lightboxOverlay');
  const lbImg = document.getElementById('lightboxImg');
  const lbCap = document.getElementById('lightboxCaption');
  const lbClose = lbOverlay?.querySelector('.lightbox-close');

  function closeLightbox() {
    if (!lbOverlay) return;
    lbOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.lightbox-trigger').forEach(img => {
    img.addEventListener('click', () => {
      if (!lbOverlay || !lbImg || !lbCap) return;
      lbImg.src = img.src;
      lbImg.alt = img.alt || '';
      const capEl = img.closest('figure')?.querySelector('figcaption');
      lbCap.textContent = capEl ? capEl.textContent : (img.alt || '');
      lbOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      lbClose?.focus();
    });
  });

  lbClose?.addEventListener('click', closeLightbox);
  lbOverlay?.addEventListener('click', e => {
    if (e.target === lbOverlay) closeLightbox();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && lbOverlay?.classList.contains('active')) closeLightbox();
  });
})();

// ── Init ──────────────────────────────────────
updateActiveLink();
renderCarousel();
