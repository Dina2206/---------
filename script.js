// script.js
(function () {
  'use strict';

  /* ---------- 1. Кастомный курсор и блёстки ---------- */
  const cursor = document.getElementById('customCursor');
  if (cursor) {
    let lastSparkleTime = 0;
    let cursorInitialized = false;

    document.addEventListener('mousemove', function (e) {
      if (!cursorInitialized) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        cursor.classList.add('is-active');
        cursorInitialized = true;
      } else {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
      }

      const now = Date.now();
      if (now - lastSparkleTime > 30) {
        createSparkle(e.clientX, e.clientY);
        lastSparkleTime = now;
      }
    });

    const hoverElements = document.querySelectorAll(
      'a, button, input, textarea, .faq__question, .skill-card, .gallery-card'
    );
    hoverElements.forEach(function (el) {
      el.addEventListener('mouseenter', function () {
        cursor.classList.add('cursor--hover');
      });
      el.addEventListener('mouseleave', function () {
        cursor.classList.remove('cursor--hover');
      });
    });

    function createSparkle(x, y) {
      const sparkle = document.createElement('div');
      sparkle.className = 'sparkle';

      const randomX = (Math.random() - 0.5) * 60;
      const randomY = (Math.random() - 0.5) * 60;
      sparkle.style.setProperty('--x', randomX + 'px');
      sparkle.style.setProperty('--y', randomY + 'px');
      sparkle.style.left = x + 'px';
      sparkle.style.top = y + 'px';

      const colors = ['#ff2d95', '#00ffff', '#a020f0'];
      const color = colors[Math.floor(Math.random() * colors.length)];
      sparkle.style.background = color;
      sparkle.style.boxShadow = '0 0 10px ' + color + ', 0 0 20px ' + color;

      document.body.appendChild(sparkle);
      setTimeout(function () { sparkle.remove(); }, 800);
    }
  }

  /* ---------- 2. FAQ ---------- */
  const faqItems = document.querySelectorAll('.faq__item');
  if (faqItems.length) {
    faqItems.forEach(function (item) {
      const question = item.querySelector('.faq__question');
      if (!question) return;
      question.addEventListener('click', function () {
        faqItems.forEach(function (other) {
          if (other !== item) other.classList.remove('faq__item--open');
        });
        item.classList.toggle('faq__item--open');
      });
    });
  }

  /* ---------- 3. Модальное окно ---------- */
  const modal = document.getElementById('contactModal');
  const btnOpen = document.getElementById('openContactModal');
  const btnClose = document.getElementById('closeModalBtn');
  const overlay = document.getElementById('closeModal');
  const modalTitle = document.getElementById('modalTitle');
  const titleText = '> SECURE_CONNECTION_ESTABLISHED';
  let typeTimer = null;

  function typeWriter(element, text, i) {
    if (!element) return;
    if (i === 0) element.textContent = '';
    if (i < text.length) {
      element.textContent += text.charAt(i);
      typeTimer = setTimeout(function () { typeWriter(element, text, i + 1); }, 50);
    }
  }

  if (modal && btnOpen && btnClose && overlay) {
    btnOpen.addEventListener('click', function () {
      modal.classList.add('cyber-modal--open');
      if (typeTimer) clearTimeout(typeTimer);
      setTimeout(function () { typeWriter(modalTitle, titleText, 0); }, 100);
    });

    function closeModal() {
      modal.classList.remove('cyber-modal--open');
      if (typeTimer) clearTimeout(typeTimer);
    }

    btnClose.addEventListener('click', closeModal);
    overlay.addEventListener('click', closeModal);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('cyber-modal--open')) {
        closeModal();
      }
    });
  }
})();
