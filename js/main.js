/* ===== RUPA WEB CREATIONS — MAIN JS ===== */

// ===== PAGE LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('pageLoader').classList.add('hidden');
  }, 1300);
});

// ===== DARK MODE =====
const darkToggle = document.getElementById('darkToggle');
const savedTheme = localStorage.getItem('rw-theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);

darkToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('rw-theme', next);
});

// ===== NAV SCROLL =====
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
  // back to top
  document.getElementById('backToTop').classList.toggle('visible', window.scrollY > 400);
  // mobile CTA
  document.getElementById('mobileCta').style.display = window.scrollY > 200 ? 'flex' : 'none';
});

// ===== HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// ===== FOOTER YEAR =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== BACK TO TOP =====
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll(
  '.service-card, .why-item, .about__text, .contact__text, .contact__form, .stat-item, .portfolio-card, .testimonial-card, .tech-item, .industry-item, .process-step, .pricing-card, .maintenance-plan, .faq-item, [data-reveal]'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => entry.target.classList.add('visible'), parseInt(delay));
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => {
  if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', 'fade-up');
  revealObserver.observe(el);
});

// ===== ACTIVE NAV LINKS =====
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav__links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { threshold: 0.3 });

sections.forEach(s => sectionObserver.observe(s));

// ===== ANIMATED COUNTERS =====
const counterEls = document.querySelectorAll('[data-count]');
let countersStarted = false;

const startCounters = () => {
  if (countersStarted) return;
  counterEls.forEach(el => {
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;

    const update = () => {
      current = Math.min(current + step, target);
      el.textContent = Math.round(current) + suffix;
      if (current < target) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  });
  countersStarted = true;
};

const statsSection = document.querySelector('.stats');
if (statsSection) {
  const statsObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) startCounters();
  }, { threshold: 0.3 });
  statsObserver.observe(statsSection);
}

// ===== PORTFOLIO FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioCards = document.querySelectorAll('.portfolio-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('filter-btn--active'));
    btn.classList.add('filter-btn--active');

    const filter = btn.dataset.filter;
    portfolioCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !match);
      if (match) {
        card.style.animation = 'none';
        requestAnimationFrame(() => {
          card.style.animation = '';
        });
      }
    });
  });
});

// ===== FAQ ACCORDION =====
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const answer = btn.nextElementSibling;
    const isOpen = btn.getAttribute('aria-expanded') === 'true';

    // Close all
    document.querySelectorAll('.faq-question').forEach(b => {
      b.setAttribute('aria-expanded', 'false');
      b.nextElementSibling.classList.remove('open');
    });

    // Open clicked (if was closed)
    if (!isOpen) {
      btn.setAttribute('aria-expanded', 'true');
      answer.classList.add('open');
    }
  });
});

// ===== PROJECT COST CALCULATOR =====
const calcType = document.getElementById('calcType');
const calcSeo = document.getElementById('calcSeo');
const calcBlog = document.getElementById('calcBlog');
const calcSocial = document.getElementById('calcSocial');
const calcResult = document.getElementById('calcResult');

const basePrices = {
  '5': 8999,
  '10': 18999,
  '20': 34999,
  '15': 14999,
};

const updateCalc = () => {
  let total = basePrices[calcType.value] || 8999;
  if (calcSeo.checked) total += 3000;
  if (calcBlog.checked) total += 2000;
  if (calcSocial.checked) total += 2500;
  calcResult.textContent = '₹' + total.toLocaleString('en-IN');
};

if (calcType) {
  [calcType, calcSeo, calcBlog, calcSocial].forEach(el => {
    el.addEventListener('change', updateCalc);
  });
  updateCalc();
}

// ===== CONTACT FORM (EmailJS integration) =====
// SETUP: Replace YOUR_SERVICE_ID, YOUR_TEMPLATE_ID, YOUR_PUBLIC_KEY below
// Get these free at https://www.emailjs.com
// Template variables: {{name}}, {{email}}, {{phone}}, {{service}}, {{budget}}, {{message}}

const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';

// Load EmailJS SDK
(function(){
  var script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
  script.onload = function() {
    if (typeof emailjs !== 'undefined') {
      emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
    }
  };
  document.head.appendChild(script);
})();

const form = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const formFail    = document.getElementById('formFail');
const submitBtn   = document.getElementById('submitBtn');

function validateField(id, errorId, condition) {
  const el = document.getElementById(id);
  const err = document.getElementById(errorId);
  const invalid = !condition(el.value.trim());
  el.classList.toggle('error', invalid);
  err.classList.toggle('show', invalid);
  return !invalid;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Honeypot check
  if (form.querySelector('[name="_honey"]').value) return;

  // Validate
  const nameOk    = validateField('name',    'nameError',    v => v.length >= 2);
  const emailOk   = validateField('email',   'emailError',   v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
  const messageOk = validateField('message', 'messageError', v => v.length >= 10);
  if (!nameOk || !emailOk || !messageOk) return;

  // Loading state
  submitBtn.querySelector('.btn-text').hidden = true;
  submitBtn.querySelector('.btn-loading').hidden = false;
  submitBtn.disabled = true;
  formSuccess.classList.remove('show');
  formFail.classList.remove('show');

  const params = {
    name:    document.getElementById('name').value.trim(),
    email:   document.getElementById('email').value.trim(),
    phone:   document.getElementById('phone').value.trim() || 'Not provided',
    service: document.getElementById('service').value || 'Not specified',
    budget:  document.getElementById('budget').value || 'Not specified',
    message: document.getElementById('message').value.trim(),
  };

  try {
    // If EmailJS keys not configured, fall back to mailto
    if (EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID') {
      // Fallback: open mailto link
      const subject = encodeURIComponent(`Website enquiry from ${params.name}`);
      const body = encodeURIComponent(
        `Name: ${params.name}\nEmail: ${params.email}\nPhone: ${params.phone}\nService: ${params.service}\nBudget: ${params.budget}\n\nMessage:\n${params.message}`
      );
      window.location.href = `mailto:rupawebcreations@gmail.com?subject=${subject}&body=${body}`;
      formSuccess.classList.add('show');
      form.reset();
    } else {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params);
      formSuccess.classList.add('show');
      form.reset();
      setTimeout(() => formSuccess.classList.remove('show'), 6000);
    }
  } catch (err) {
    console.error('EmailJS error:', err);
    formFail.classList.add('show');
    setTimeout(() => formFail.classList.remove('show'), 8000);
  } finally {
    submitBtn.querySelector('.btn-text').hidden = false;
    submitBtn.querySelector('.btn-loading').hidden = true;
    submitBtn.disabled = false;
  }
});
