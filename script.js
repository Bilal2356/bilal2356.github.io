
(() => {
  'use strict';

  // ==========================================
  // MOBILE NAVIGATION
  // ==========================================

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');

      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation' : 'Open navigation'
      );
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation');
      });
    });
  }

  // ==========================================
  // AUTOMATIC FOOTER YEAR
  // ==========================================

  const year = document.getElementById('year');

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // ==========================================
  // BACK TO TOP BUTTON
  // ==========================================

  const topButton = document.querySelector('.back-to-top');

  const updateTopButton = () => {
    if (topButton) {
      topButton.classList.toggle('visible', window.scrollY > 500);
    }
  };

  window.addEventListener('scroll', updateTopButton, {
    passive: true
  });

  updateTopButton();

  if (topButton) {
    topButton.addEventListener('click', (event) => {
      event.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ==========================================
  // SCROLL REVEAL ANIMATIONS
  // ==========================================

  const revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    revealItems.forEach((item) => {
      observer.observe(item);
    });
  } else {
    revealItems.forEach((item) => {
      item.classList.add('is-visible');
    });
  }

  // ==========================================
  // CERTIFICATE GALLERY
  // Click to expand a certificate.
  // Clicking another collapses the previous one.
  // ==========================================

  const certificateGallery = document.querySelector(
    '.certificate-gallery'
  );

  if (certificateGallery) {
    const certificates = certificateGallery.querySelectorAll(
      '.certificate-card'
    );

    certificates.forEach((certificate) => {
      certificate.setAttribute('tabindex', '0');
      certificate.setAttribute('aria-expanded', 'false');
      certificate.setAttribute('role', 'button');

      const toggleCertificate = () => {
        const isExpanded = certificate.classList.contains('expanded');

        // Collapse every certificate first.
        certificates.forEach((item) => {
          item.classList.remove('expanded');
          item.setAttribute('aria-expanded', 'false');
        });

        // Expand the selected certificate if it was closed.
        if (!isExpanded) {
          certificate.classList.add('expanded');
          certificate.setAttribute('aria-expanded', 'true');
        }
      };

      certificate.addEventListener('click', (event) => {
        // Prevent the browser from opening the linked PDF
        // when clicking the certificate card itself.
        if (
          event.target.closest('a') &&
          event.target.closest('a') !== certificate
        ) {
          return;
        }

        event.preventDefault();
        toggleCertificate();
      });

      certificate.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          toggleCertificate();
        }

        if (event.key === 'Escape') {
          certificate.classList.remove('expanded');
          certificate.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

})();
