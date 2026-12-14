
  'use strict';

  (() => {
    /* ---------- 1. Кастомный курсор и блёстки ---------- */

    const cursor = document.getElementById('customCursor');

    const isFinePointer = window.matchMedia?.(
      '(pointer: fine)'
    ).matches ?? false;

    const prefersReducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches ?? false;

    if (cursor && isFinePointer && !prefersReducedMotion) {
      let lastSparkleTime = 0;
      let cursorInitialized = false;

      const colors = ['#ff2d95', '#00ffff', '#a020f0'];

      const interactiveSelector =
        'a, button, input, textarea, select, .skill-card, .gallery-card';

      document.addEventListener('mousemove', (event) => {
        const { clientX, clientY } = event;

        cursor.style.left = `${clientX}px`;
        cursor.style.top = `${clientY}px`;

        if (!cursorInitialized) {
          cursor.classList.add('is-active');
          cursorInitialized = true;
        }

        const now = Date.now();

        if (now - lastSparkleTime > 70) {
          createSparkle(clientX, clientY);
          lastSparkleTime = now;
        }
      });

      document.addEventListener('pointerover', (event) => {
        if (!(event.target instanceof Element)) return;

        if (event.target.closest(interactiveSelector)) {
          cursor.classList.add('cursor--hover');
        }
      });

      document.addEventListener('pointerout', (event) => {
        if (!(event.target instanceof Element)) return;

        const interactiveElement =
          event.target.closest(interactiveSelector);

        if (!interactiveElement) return;

        if (
          event.relatedTarget instanceof Node &&
          interactiveElement.contains(event.relatedTarget)
        ) {
          return;
        }

        cursor.classList.remove('cursor--hover');
      });

      function createSparkle(x, y) {
        const sparkle = document.createElement('div');

        sparkle.className = 'sparkle';

        const randomX = (Math.random() - 0.5) * 60;
        const randomY = (Math.random() - 0.5) * 60;

        sparkle.style.setProperty('--x', `${randomX}px`);
        sparkle.style.setProperty('--y', `${randomY}px`);
        sparkle.style.left = `${x}px`;
        sparkle.style.top = `${y}px`;

        const color = colors[
          Math.floor(Math.random() * colors.length)
        ];

        sparkle.style.background = color;
        sparkle.style.boxShadow =
          `0 0 10px ${color}, 0 0 20px ${color}`;

        document.body.appendChild(sparkle);

        window.setTimeout(() => {
          sparkle.remove();
        }, 800);
      }
    }

    /* ---------- 2. FAQ ---------- */

    const faqContainer = document.querySelector('.faq');

    if (faqContainer) {
      faqContainer.addEventListener('click', (event) => {
        if (!(event.target instanceof Element)) return;

        const question = event.target.closest('.faq__question');

        if (!question || !faqContainer.contains(question)) return;

        const answerId = question.getAttribute('aria-controls');

        if (!answerId) return;

        const answer = document.getElementById(answerId);

        if (!answer) return;

        const isExpanded =
          question.getAttribute('aria-expanded') === 'true';

        faqContainer
          .querySelectorAll('.faq__question')
          .forEach((otherQuestion) => {
            const otherAnswerId =
              otherQuestion.getAttribute('aria-controls');

            const otherAnswer = otherAnswerId
              ? document.getElementById(otherAnswerId)
              : null;

            otherQuestion.setAttribute('aria-expanded', 'false');

            otherQuestion
              .closest('.faq__item')
              ?.classList.remove('faq__item--open');

            if (otherAnswer) {
              otherAnswer.hidden = true;
            }
          });

        if (!isExpanded) {
          question.setAttribute('aria-expanded', 'true');

          question
            .closest('.faq__item')
            ?.classList.add('faq__item--open');

          answer.hidden = false;
        }
      });
    }

    /* ---------- 3. Модальное окно ---------- */

    const modal = document.getElementById('contactModal');
    const btnOpen = document.getElementById('openContactModal');
    const btnClose = document.getElementById('closeModalBtn');
    const overlay = document.getElementById('modalOverlay');
    const modalTitle = document.getElementById('modalTitle');

    const titleText = '> SECURE_CONNECTION_ESTABLISHED';

    let typeTimer = null;
    let openTimer = null;
    let lastFocusedElement = null;

    function typeWriter(element, text, index = 0) {
      if (!element) return;

      if (index === 0) {
        element.textContent = '';
      }

      if (index < text.length) {
        element.textContent += text.charAt(index);

        typeTimer = window.setTimeout(() => {
          typeWriter(element, text, index + 1);
        }, 50);
      }
    }

    function openModal() {
      if (!modal || modal.classList.contains('cyber-modal--open')) {
        return;
      }

      lastFocusedElement = document.activeElement;

      modal.classList.add('cyber-modal--open');
      modal.setAttribute('aria-hidden', 'false');
      modal.inert = false;

      document.body.classList.add('modal-active');

      if (typeTimer) {
        window.clearTimeout(typeTimer);
        typeTimer = null;
      }

      if (openTimer) {
        window.clearTimeout(openTimer);
        openTimer = null;
      }

      openTimer = window.setTimeout(() => {
        typeWriter(modalTitle, titleText);
        openTimer = null;
      }, 100);

      const firstInput = modal.querySelector(
        'input:not([type="hidden"]):not([disabled]), ' +
        'textarea:not([disabled]), ' +
        'select:not([disabled])'
      );

      (firstInput || btnClose)?.focus();
    }

    function closeModal() {
      if (!modal || !modal.classList.contains('cyber-modal--open')) {
        return;
      }

      modal.classList.remove('cyber-modal--open');
      modal.setAttribute('aria-hidden', 'true');
      modal.inert = true;

      document.body.classList.remove('modal-active');

      if (typeTimer) {
        window.clearTimeout(typeTimer);
        typeTimer = null;
      }

      if (openTimer) {
        window.clearTimeout(openTimer);
        openTimer = null;
      }

      if (lastFocusedElement instanceof HTMLElement) {
        lastFocusedElement.focus();
      }
    }

    if (modal && btnOpen && btnClose && overlay) {
      btnOpen.addEventListener('click', openModal);
      btnClose.addEventListener('click', closeModal);
      overlay.addEventListener('click', closeModal);

      document.addEventListener('keydown', (event) => {
        if (!modal.classList.contains('cyber-modal--open')) return;

        if (event.key === 'Escape') {
          closeModal();
          return;
        }

        if (event.key === 'Tab') {
          const focusableElements = modal.querySelectorAll(
            'a[href], button:not([disabled]), ' +
            'input:not([disabled]), textarea:not([disabled]), ' +
            'select:not([disabled]), ' +
            '[tabindex]:not([tabindex="-1"])'
          );

          const focusable = Array.from(focusableElements).filter(
            (element) => {
              return !element.hidden &&
                !element.closest('[hidden]');
            }
          );

          if (focusable.length === 0) {
            event.preventDefault();
            return;
          }

          const first = focusable[0];
          const last = focusable[focusable.length - 1];

          if (
            event.shiftKey &&
            (document.activeElement === first ||
              !modal.contains(document.activeElement))
          ) {
            event.preventDefault();
            last.focus();
          } else if (
            !event.shiftKey &&
            (document.activeElement === last ||
              !modal.contains(document.activeElement))
          ) {
            event.preventDefault();
            first.focus();
          }
        }
      });
    }

    /* ---------- 4. Переключение темы ---------- */

    const themeToggle = document.getElementById('themeToggle');
    const root = document.documentElement;

    function applyTheme(theme) {
      const validTheme = theme === 'light' ? 'light' : 'dark';

      root.setAttribute('data-theme', validTheme);

      if (themeToggle) {
        const isLight = validTheme === 'light';

        themeToggle.setAttribute('aria-pressed', String(isLight));

        themeToggle.setAttribute(
          'aria-label',
          isLight ? 'Switch to dark theme' : 'Switch to light theme'
        );

        const themeText = themeToggle.querySelector(
          '.theme-toggle__text'
        );

        if (themeText) {
          themeText.textContent = isLight
            ? 'DARK MODE'
            : 'LIGHT MODE';
        }
      }
    }

    let savedTheme = 'dark';

    try {
      const storedTheme = localStorage.getItem('portfolioTheme');

      if (storedTheme === 'light' || storedTheme === 'dark') {
        savedTheme = storedTheme;
      }
    } catch {
      // Используем стандартную тему, если localStorage недоступен
    }

    applyTheme(savedTheme);

    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        const currentTheme = root.getAttribute('data-theme');

        const newTheme = currentTheme === 'light'
          ? 'dark'
          : 'light';

        applyTheme(newTheme);

        try {
          localStorage.setItem('portfolioTheme', newTheme);
        } catch {
          // Тема продолжит работать до перезагрузки страницы
        }
      });
    }

    /* ---------- 5. Отправка контактной формы ---------- */

    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm) {
      const submitButton = contactForm.querySelector(
        'button[type="submit"]'
      );

      const originalButtonText = submitButton?.textContent.trim() ||
        'TRANSMIT DATA >';

      contactForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (!contactForm.reportValidity()) return;

        if (submitButton?.disabled) return;

        const formData = new FormData(contactForm);
        const endpoint = contactForm.getAttribute('action')?.trim();

        if (!endpoint) {
          if (formStatus) {
            formStatus.textContent =
              'Form endpoint is not configured.';
          }

          return;
        }

        if (submitButton) {
          submitButton.disabled = true;
          submitButton.textContent = 'SENDING...';
        }

        if (formStatus) {
          formStatus.textContent = 'Sending message...';
        }

        try {
          const response = await fetch(endpoint, {
            method: 'POST',
            body: formData,
            headers: {
              Accept: 'application/json'
            }
          });

          if (!response.ok) {
            throw new Error('Form submission failed.');
          }

          if (formStatus) {
            formStatus.textContent = 'Message sent successfully!';
          }

          contactForm.reset();
        } catch {
          if (formStatus) {
            formStatus.textContent =
              'Could not send the message. Please try again later.';
          }
        } finally {
          if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;
          }
        }
      });
    }

    /* ---------- 6. Анимация GSAP ---------- */

    if (window.gsap && !prefersReducedMotion) {
      const hero = document.querySelector('.hero');

      if (hero) {
        window.gsap.from(hero, {
          opacity: 0,
          y: 30,
          duration: 1,
          ease: 'power2.out'
        });
      }
    }
  })();
