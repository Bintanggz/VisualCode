/* ═══════════════════════════════════════════════
   VisualCode.id — Premium Landing Page Script
   ═══════════════════════════════════════════════ */

'use strict';

/* ─── Navbar Scroll ─── */
const navbar = document.getElementById('navbar');
const scrollTop = document.getElementById('scroll-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  if (window.scrollY > 400) {
    scrollTop.classList.add('visible');
  } else {
    scrollTop.classList.remove('visible');
  }
}, { passive: true });

scrollTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ─── Mobile Nav ─── */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobile-nav');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open');
  document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
});

document.querySelectorAll('.mobile-nav-link, .mobile-nav .btn').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ─── Smooth Anchor Scrolling ─── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ─── Scroll-Reveal Animations ─── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

/* ─── Section Card Animations ─── */
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, entry.target.dataset.delay || 0);
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

const animateCards = (selector, delayIncrement = 80) => {
  document.querySelectorAll(selector).forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(28px)';
    card.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
    card.dataset.delay = i * delayIncrement;
    cardObserver.observe(card);
  });
};

animateCards('.service-card', 80);
animateCards('.portfolio-card', 100);
animateCards('.testi-card', 80);
animateCards('.pricing-card', 100);
animateCards('.why-card', 70);
animateCards('.faq-item', 50);

/* ─── Counter Animation ─── */
const counters = document.querySelectorAll('.stat-number[data-count]');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const duration = 1800;
      const start = Date.now();
      const startVal = 0;
      const easeOut = t => 1 - Math.pow(1 - t, 3);

      const update = () => {
        const elapsed = Date.now() - start;
        const progress = Math.min(elapsed / duration, 1);
        const current = Math.round(startVal + easeOut(progress) * (target - startVal));
        el.textContent = current.toLocaleString();
        if (progress < 1) requestAnimationFrame(update);
      };

      requestAnimationFrame(update);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

counters.forEach(el => counterObserver.observe(el));

/* ─── Portfolio Filter ─── */
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioCards = document.querySelectorAll('.portfolio-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;

    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    portfolioCards.forEach(card => {
      const cat = card.dataset.cat;
      if (filter === 'all' || cat === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeInCard 0.4s ease forwards';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

/* ─── FAQ Accordion ─── */
document.querySelectorAll('.faq-item').forEach(item => {
  const btn = item.querySelector('.faq-question');
  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    // Close all
    document.querySelectorAll('.faq-item.open').forEach(i => {
      i.classList.remove('open');
      i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    });
    // Open clicked (if wasn't open)
    if (!isOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  });
});

/* ─── Pricing Toggle ─── */
const pricingToggle = document.getElementById('pricing-toggle');
let isAnnual = false;

pricingToggle.addEventListener('click', () => {
  isAnnual = !isAnnual;
  pricingToggle.classList.toggle('active', isAnnual);

  document.querySelectorAll('.price-amount').forEach(el => {
    const monthly = parseInt(el.dataset.monthly, 10);
    const annual = parseInt(el.dataset.annual, 10);
    if (isNaN(monthly) || isNaN(annual)) return;

    const target = isAnnual ? annual : monthly;
    const current = parseInt(el.textContent.replace(/,/g, ''), 10) || 0;

    animateNum(el, current, target, 500);
  });
});

function animateNum(el, from, to, duration) {
  const start = Date.now();
  const update = () => {
    const elapsed = Date.now() - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(from + eased * (to - from));
    el.textContent = current.toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

/* ─── Contact Form ─── */
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = contactForm.querySelector('#form-submit');
    const originalText = btn.innerHTML;

    // Simulate sending
    btn.innerHTML = 'Sending...';
    btn.disabled = true;

    setTimeout(() => {
      contactForm.style.display = 'none';
      formSuccess.hidden = false;
    }, 1800);
  });
}

/* ─── CSS Keyframe for card reveal ─── */
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInCard {
    from { opacity: 0; transform: scale(0.97) translateY(12px); }
    to   { opacity: 1; transform: scale(1) translateY(0); }
  }
`;
document.head.appendChild(style);

/* ─── Cursor glow effect (subtle hero enhancement) ─── */
const heroBg = document.querySelector('.hero-bg');
if (heroBg && window.innerWidth > 768) {
  document.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    const orb1 = heroBg.querySelector('.hero-orb-1');
    const orb2 = heroBg.querySelector('.hero-orb-2');
    if (orb1) orb1.style.transform = `translate(${x * 20}px, ${y * 20}px)`;
    if (orb2) orb2.style.transform = `translate(${-x * 20}px, ${-y * 20}px)`;
  });
}

/* ─── Active Nav Link on Scroll ─── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = 'var(--white)';
    }
  });
}, { passive: true });

console.log('%c🚀 VisualCode.id', 'font-size:18px;font-weight:900;background:linear-gradient(135deg,#4F7FFA,#8B5CF6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;');
console.log('%cPremium Software House & Digital Agency', 'color:#8b9ab8;font-size:12px;');
