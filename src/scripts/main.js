/*
 * Harborly — browser interactions
 * Kept deliberately small: header state, mobile menu, reveals, contact form.
 */
(() => {
  const doc = document;

  /* ---------- header state, scroll progress, hero parallax ---------- */
  const head = doc.getElementById('site-head');
  const progress = doc.getElementById('scroll-progress');
  const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const heroGlow = doc.querySelector('.hero-bg .glow');
  const heroGhost = doc.querySelector('.hero-bg .ghost');
  const heroArt = doc.querySelector('.hero-art');

  if (head || progress || heroArt) {
    let ticking = false;
    const update = () => {
      const y = window.scrollY || window.pageYOffset;

      if (head) head.classList.toggle('is-scrolled', y > 12);

      if (progress) {
        const max = doc.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + '%';
      }

      if (!reduceMotionQuery.matches && y < window.innerHeight * 1.4) {
        if (heroGlow) heroGlow.style.transform = `translate3d(0, ${y * 0.06}px, 0)`;
        if (heroGhost) heroGhost.style.transform = `translate3d(0, ${y * -0.05}px, 0)`;
        if (heroArt) heroArt.style.transform = `translate3d(0, ${y * -0.03}px, 0)`;
      }

      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- mobile menu ---------- */
  const body = doc.body;
  const toggle = doc.querySelector('[data-menu-toggle]');
  const menu = doc.querySelector('[data-menu]');
  let lastFocus = null;

  if (toggle && menu) {
    const open = () => {
      lastFocus = doc.activeElement;
      body.classList.add('menu-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close menu');
      menu.removeAttribute('inert');
      menu.setAttribute('aria-hidden', 'false');
      window.setTimeout(() => {
        const first = menu.querySelector('a, button');
        if (first) first.focus();
      }, 90);
    };

    const close = ({ restoreFocus = true } = {}) => {
      body.classList.remove('menu-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      menu.setAttribute('aria-hidden', 'true');
      menu.setAttribute('inert', '');
      if (restoreFocus && lastFocus && typeof lastFocus.focus === 'function') {
        lastFocus.focus();
      }
    };

    toggle.addEventListener('click', () => {
      if (body.classList.contains('menu-open')) close();
      else open();
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => close({ restoreFocus: false }));
    });

    doc.addEventListener('keydown', (event) => {
      if (!body.classList.contains('menu-open')) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        return;
      }

      if (event.key !== 'Tab') return;

      const items = Array.from(
        menu.querySelectorAll('a[href], button:not([disabled])')
      ).filter((el) => el.offsetParent !== null);

      if (!items.length) return;

      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && doc.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && doc.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    const mq = window.matchMedia('(min-width: 961px)');
    const onBreakpoint = (event) => {
      if (event.matches && body.classList.contains('menu-open')) {
        close({ restoreFocus: false });
      }
    };
    if (mq.addEventListener) mq.addEventListener('change', onBreakpoint);
    else mq.addListener(onBreakpoint);
  }

  /* ---------- reveal on scroll ---------- */
  const reveals = Array.from(doc.querySelectorAll('[data-reveal]'));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reduceMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- contact form (honest mailto fallback) ---------- */
  const form = doc.querySelector('[data-form]');
  if (!form) return;

  const email = form.getAttribute('data-email') || '';
  const emailVerified = Boolean(email) && form.getAttribute('data-email-verified') === 'true';
  const status = doc.getElementById('form-status');
  const fields = Array.from(form.querySelectorAll('input, select, textarea'));
  let attempted = false;

  const rules = {
    name: (value) =>
      value.trim().length >= 2 || 'Please enter your name.',
    email: (value) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()) ||
      'Please enter a valid email address.',
    projectType: (value) =>
      value.trim() !== '' || 'Please choose a project type.',
    budget: (value) =>
      value.trim() !== '' || 'Please choose a budget range.',
    message: (value) =>
      value.trim().length >= 20 ||
      'Please add a little more detail (at least 20 characters).',
  };

  const errorFor = (input) => doc.getElementById(`${input.id}-err`);

  const validate = (input) => {
    const rule = rules[input.name];
    if (!rule) return true;

    const result = rule(input.value);
    const valid = result === true;
    const wrap = input.closest('.field');
    const error = errorFor(input);

    if (wrap) wrap.classList.toggle('invalid', !valid);
    if (error) error.textContent = valid ? '' : String(result);
    input.setAttribute('aria-invalid', valid ? 'false' : 'true');

    return valid;
  };

  const setStatus = (kind, message) => {
    if (!status) return;
    status.hidden = false;
    status.className = `form-status ${kind}`;
    status.textContent = message;
  };

  fields.forEach((input) => {
    input.addEventListener('blur', () => {
      if (attempted) validate(input);
    });
    input.addEventListener('input', () => {
      if (attempted) validate(input);
    });
    input.addEventListener('change', () => {
      if (attempted) validate(input);
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    attempted = true;

    let firstInvalid = null;
    fields.forEach((input) => {
      const valid = validate(input);
      if (!valid && !firstInvalid) firstInvalid = input;
    });

    if (firstInvalid) {
      setStatus('warn', 'Please check the highlighted fields and try again.');
      firstInvalid.focus();
      return;
    }

    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const from = String(data.get('email') || '').trim();
    const projectType = String(data.get('projectType') || '').trim();
    const budget = String(data.get('budget') || '').trim();
    const message = String(data.get('message') || '').trim();

    const mailSubject = `New enquiry — ${projectType}`;
    const mailBody = [
      `Name: ${name}`,
      `Email: ${from}`,
      `Project type: ${projectType}`,
      `Budget range: ${budget}`,
      '',
      message,
    ].join('\n');

    const href = `mailto:${email}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(mailBody)}`;

    setStatus(
      'ok',
      emailVerified
        ? `Opening your email app with the message ready to send. If nothing happens, email us directly at ${email}.`
        : 'Opening your email app with the message ready to send. This demo form does not store or submit anything.'
    );
    window.location.href = href;
  });
})();