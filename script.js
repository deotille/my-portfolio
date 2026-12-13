/* ============================================================
   DEOTILLE GOYET — PORTFOLIO INTERACTIONS
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic footer year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Sticky header elevation on scroll
  const header = document.querySelector('.site-header');
  const handleScrollHeader = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 18);
  };
  handleScrollHeader();
  window.addEventListener('scroll', handleScrollHeader, { passive: true });

  // 3. Mobile navigation drawer toggle
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  const closeMenu = () => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.classList.remove('is-open');
    mobileDrawer.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.setAttribute('aria-hidden', 'true');
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('is-open');
      menuToggle.classList.toggle('is-open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }

  // 4. Active nav link highlighting based on scroll position
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const highlightNav = () => {
    const scrollPos = window.scrollY + 180;
    let currentId = '';

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', highlightNav, { passive: true });
  highlightNav();

  // 5. Gentle scroll-reveal animations
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 6. Experience & Education filter tabs
  const tabs = document.querySelectorAll('.journey-tab');
  const columnsContainer = document.getElementById('journeyColumns');
  const columns = document.querySelectorAll('.journey-column');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      if (filter === 'all') {
        columnsContainer?.classList.remove('single-column');
        columns.forEach((col) => col.classList.remove('is-hidden'));
      } else {
        columnsContainer?.classList.add('single-column');
        columns.forEach((col) => {
          col.classList.toggle('is-hidden', col.dataset.column !== filter);
        });
      }
    });
  });

  // 7. One-click copy email helper
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = 'deotille.goyet@efap.com';
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = 'Copied ✓';
      } catch {
        const tempInput = document.createElement('input');
        tempInput.value = email;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        copyBtn.textContent = 'Copied ✓';
      }
      setTimeout(() => {
        copyBtn.textContent = 'Copy';
      }, 2200);
    });
  }

  // 8. Direct email message box (opens visitor's email app pre-addressed to Deotille)
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const subjectInput = document.getElementById('messageSubject').value.trim();
      const message = document.getElementById('messageBody').value.trim();

      if (!name || !email || !message) {
        formFeedback.textContent = 'Please fill in your name, email, and message before sending.';
        formFeedback.classList.add('error');
        return;
      }

      formFeedback.classList.remove('error');

      const subject = subjectInput || `Hello from ${name} via your portfolio`;
      const bodyLines = [
        `Hi Deotille,`,
        ``,
        message,
        ``,
        `Best,`,
        name,
        `(${email})`
      ];

      const mailtoUrl = `mailto:deotille.goyet@efap.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

      window.location.href = mailtoUrl;

      formFeedback.textContent =
        'Opening your email app addressed to deotille.goyet@efap.com — thank you for reaching out!';
    });
  }
});
