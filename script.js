/* ═══════════════════════════════════════════════════════════
   THE OLIVE TREE TATTOO STUDIO — script.js
   Plain vanilla JS, no dependencies.
═══════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── Sticky header ──────────────────────────────────────── */
  const header = document.getElementById('site-header');

  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }, { passive: true });
  }


  /* ── Mobile nav ─────────────────────────────────────────── */
  const hamburger  = document.getElementById('hamburger');
  const overlay    = document.getElementById('mobile-nav-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function openNav() {
    if (!hamburger || !overlay) return;
    hamburger.classList.add('is-open');
    hamburger.setAttribute('aria-expanded', 'true');
    hamburger.setAttribute('aria-label', 'Close navigation menu');
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeNav() {
    if (!hamburger || !overlay) return;
    hamburger.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open navigation menu');
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  if (hamburger) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.contains('is-open') ? closeNav() : openNav();
    });
  }

  /* Close when a mobile nav link is tapped */
  mobileLinks.forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  /* Close on backdrop click */
  if (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeNav();
    });
  }

  /* Close on Escape */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav();
  });


  /* ── Smooth scroll (anchor links) ──────────────────────── */
  /* CSS scroll-behavior handles modern browsers.
     This fills the gap for older Safari / reduced-motion users. */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      var target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      var headerH = header ? header.offsetHeight : 0;
      var top = target.getBoundingClientRect().top + window.scrollY - headerH - 16;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });


  /* ── File upload label ──────────────────────────────────── */
  var fileInput     = document.getElementById('f-images');
  var fileLabelText = document.getElementById('file-label-text');

  if (fileInput && fileLabelText) {
    fileInput.addEventListener('change', function () {
      var files = fileInput.files;
      if (!files || files.length === 0) {
        fileLabelText.textContent = 'Choose files — JPG or PNG';
      } else if (files.length === 1) {
        fileLabelText.textContent = files[0].name;
      } else {
        fileLabelText.textContent = files.length + ' files selected';
      }
    });
  }


  /* ── Enquiry form — Formspree AJAX submit ───────────────── */
  var form       = document.getElementById('enquiry-form');
  var submitBtn  = document.getElementById('submit-btn');
  var successMsg = document.getElementById('form-success');

  if (form && submitBtn && successMsg) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      /* Basic front-end validation */
      var required = form.querySelectorAll('[required]');
      var firstInvalid = null;
      required.forEach(function (field) {
        if (!field.value.trim()) {
          field.style.borderColor = '#c0392b';
          if (!firstInvalid) firstInvalid = field;
        } else {
          field.style.borderColor = '';
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      /* Send to Formspree */
      var formData = new FormData(form);
      var originalText = submitBtn.textContent;

      submitBtn.textContent = 'Sending…';
      submitBtn.disabled = true;

      fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      })
        .then(function (res) {
          if (res.ok) {
            /* Hide form, show success */
            form.style.display = 'none';
            successMsg.removeAttribute('hidden');
            successMsg.classList.add('visible');
            /* Scroll success into view */
            successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
          } else {
            return res.json().then(function (data) {
              var msg = (data.errors && data.errors.length)
                ? data.errors.map(function (err) { return err.message; }).join('. ')
                : 'Something went wrong — please try again or contact us on Instagram.';
              alert(msg);
            });
          }
        })
        .catch(function () {
          alert('Network error — please check your connection and try again.');
        })
        .finally(function () {
          /* Only re-enable if still visible (i.e., on error) */
          if (form.style.display !== 'none') {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
          }
        });
    });

    /* Remove red borders on field input */
    form.querySelectorAll('input, textarea, select').forEach(function (field) {
      field.addEventListener('input', function () {
        field.style.borderColor = '';
      });
    });
  }

})();
