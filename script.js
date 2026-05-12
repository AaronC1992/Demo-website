/* ============================================================
   Hunt's Honey Do's — script.js
   Simple, beginner-friendly JavaScript.
   ============================================================ */

/* ============================================================
   1. SET CURRENT YEAR IN FOOTER COPYRIGHT
   ============================================================ */
const yearEl = document.getElementById('footer-year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

/* ============================================================
   2. MOBILE HAMBURGER MENU TOGGLE
   ============================================================ */
const hamburger = document.getElementById('hamburger');
const mobileNav  = document.getElementById('mobile-nav');

if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!isOpen));
    if (isOpen) {
      mobileNav.hidden = true;
    } else {
      mobileNav.hidden = false;
    }
  });

  // Close mobile nav when any link is clicked
  mobileNav.querySelectorAll('.mobile-nav-link, .mobile-nav-fb').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.hidden = true;
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Close mobile nav when clicking outside
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
      mobileNav.hidden = true;
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ============================================================
   3. ACTIVE NAV LINK HIGHLIGHTING (scroll-based)
      Highlights the nav link for the section currently in view.
   ============================================================ */
const sections  = document.querySelectorAll('main [id]');
const navLinks  = document.querySelectorAll('.nav-link');

if (sections.length && navLinks.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === `#${entry.target.id}`
            );
          });
        }
      });
    },
    {
      root: null,
      rootMargin: `-${getComputedStyle(document.documentElement)
        .getPropertyValue('--header-h').trim() || '70px'} 0px -60% 0px`,
      threshold: 0,
    }
  );

  sections.forEach(section => observer.observe(section));
}

/* ============================================================
   4. HEADER SHADOW ON SCROLL
      Adds a stronger shadow to the header when the page is scrolled.
   ============================================================ */
const siteHeader = document.querySelector('.site-header');

if (siteHeader) {
  const onScroll = () => {
    if (window.scrollY > 10) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  // Inject the CSS for the scrolled state dynamically
  const style = document.createElement('style');
  style.textContent = `.site-header.scrolled { box-shadow: 0 2px 16px rgba(0,0,0,.12); }`;
  document.head.appendChild(style);
}

/* ============================================================
   5. CONTACT FORM — POLISHED DEMO MOCK
      Simulates a real form submission with a loading state
      followed by an animated success panel. No backend required.

      TO CONNECT THE FORM LATER:
      - Remove this block entirely
      - Set the form's action="" attribute to your form service URL
        e.g. https://formspree.io/f/YOUR_FORM_ID  (Formspree)
        or   https://your-site.netlify.app/        (Netlify Forms — add netlify attribute)
      - Follow your form service's setup instructions
   ============================================================ */

// Inject keyframe CSS for loading dots + success fade-in
(function injectMockFormStyles() {
  const s = document.createElement('style');
  s.textContent = `
    @keyframes _bounce-dot {
      0%, 80%, 100% { transform: translateY(0); opacity: .35; }
      40%            { transform: translateY(-5px); opacity: 1; }
    }
    ._loading-dots span {
      display: inline-block; width: 6px; height: 6px;
      margin: 0 2px; border-radius: 50%; background: currentColor;
      animation: _bounce-dot 1.1s ease-in-out infinite;
    }
    ._loading-dots span:nth-child(2) { animation-delay: .15s; }
    ._loading-dots span:nth-child(3) { animation-delay: .30s; }
    @keyframes _fade-up {
      from { opacity: 0; transform: translateY(14px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    ._form-success { animation: _fade-up .4s ease forwards; }
  `;
  document.head.appendChild(s);
}());

const contactForm = document.getElementById('contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('[type="submit"]');
    const fields    = contactForm.querySelectorAll('input, textarea, select');

    // --- Loading state ---
    submitBtn.disabled = true;
    submitBtn.innerHTML =
      'Sending<span class="_loading-dots" aria-hidden="true">' +
      '<span></span><span></span><span></span></span>';
    fields.forEach((f) => { f.disabled = true; });

    // --- Success state after 1.5 s ---
    setTimeout(() => {
      submitBtn.style.display = 'none';

      const panel = document.createElement('div');
      panel.className = '_form-success';
      panel.setAttribute('role', 'status');
      panel.setAttribute('aria-live', 'polite');
      panel.style.cssText = 'text-align:center;padding:2rem 1rem;';
      panel.innerHTML =
        '<div style="font-size:3rem;line-height:1;margin-bottom:.6rem" aria-hidden="true">✅</div>' +
        '<h3 style="font-family:var(--font-heading);font-size:1.4rem;color:#065f46;margin:0 0 .5rem">Message received!</h3>' +
        '<p style="color:var(--color-text-muted);font-size:.9375rem;margin:0 0 1.25rem">' +
          'This is a demo form — responses aren\'t stored yet.<br>' +
          'To reach Hunt\'s Honey Do\'s right now, message on Facebook:' +
        '</p>' +
        '<a href="https://www.facebook.com/groups/910031642781286/user/61576914245200"' +
        '   target="_blank" rel="noopener noreferrer"' +
        '   style="display:inline-flex;align-items:center;gap:.5rem;background:#1877f2;color:#fff;' +
        '          font-weight:700;padding:.7rem 1.4rem;border-radius:.5rem;text-decoration:none;font-size:.9375rem">' +
        '  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '    <path d="M22 12c0-5.522-4.477-10-10-10S2 6.478 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54' +
        '           V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562' +
        '           V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>' +
        '  </svg>' +
        '  Message on Facebook' +
        '</a>' +
        '<p style="margin:.9rem 0 0;font-size:.8125rem;color:var(--color-text-muted)">' +
        '  <button type="button" id="_form-reset-btn"' +
        '    style="background:none;border:none;color:var(--color-primary);text-decoration:underline;' +
        '           cursor:pointer;font-size:inherit;padding:0">Send another message</button>' +
        '</p>';

      contactForm.appendChild(panel);

      // Reset link restores the form to its original state
      document.getElementById('_form-reset-btn').addEventListener('click', () => {
        panel.remove();
        submitBtn.style.display = '';
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
        fields.forEach((f) => { f.disabled = false; });
        contactForm.reset();
      });
    }, 1500);
  });
}

/* ============================================================
   6. FAQ SMOOTH ANIMATION
      Adds a gentle open/close animation to <details> elements.
   ============================================================ */
document.querySelectorAll('.faq-item').forEach(details => {
  details.addEventListener('toggle', () => {
    if (details.open) {
      const answer = details.querySelector('.faq-answer');
      if (answer) {
        answer.style.animation = 'faqFadeIn 0.2s ease forwards';
      }
    }
  });
});

// Inject keyframe animation
const faqStyle = document.createElement('style');
faqStyle.textContent = `
  @keyframes faqFadeIn {
    from { opacity: 0; transform: translateY(-4px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(faqStyle);

/* ============================================================
   7. SCROLL REVEAL
      Fades in cards and sections as they enter the viewport.
      Uses IntersectionObserver (no library needed).
   ============================================================ */
const revealTargets = document.querySelectorAll(
  '.service-card, .why-card, .project-card, .review-card, .faq-item, .about-inner, .contact-inner'
);

if ('IntersectionObserver' in window && revealTargets.length) {
  // Inject the reveal CSS
  const revealStyle = document.createElement('style');
  revealStyle.textContent = `
    .reveal {
      opacity: 0;
      transform: translateY(20px);
      transition: opacity 0.5s ease, transform 0.5s ease;
    }
    .reveal.revealed {
      opacity: 1;
      transform: translateY(0);
    }
  `;
  document.head.appendChild(revealStyle);

  revealTargets.forEach((el, i) => {
    el.classList.add('reveal');
    // Stagger cards in a grid
    el.style.transitionDelay = `${(i % 6) * 60}ms`;
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealTargets.forEach(el => revealObserver.observe(el));
}
