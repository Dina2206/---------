// gallery.js
(function () {
  'use strict';

  const grid = document.getElementById('galleryGrid');
  if (!grid) return;

  const projects = window.projects;

  if (!Array.isArray(projects)) return;

  if (projects.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'gallery-page__empty';
    empty.textContent = '> NO_DATA_FOUND_IN_THIS_SECTOR';
    grid.appendChild(empty);
    return;
  }

  // Создание лайтбокса
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Просмотр работы');
  lightbox.setAttribute('aria-hidden', 'true');

  const closeButton = document.createElement('button');
  closeButton.className = 'lightbox__close';
  closeButton.type = 'button';
  closeButton.setAttribute('aria-label', 'Закрыть фотографию');
  closeButton.textContent = '✕';

  const lightboxImg = document.createElement('img');
  lightboxImg.className = 'lightbox__img';
  lightboxImg.alt = '';

  lightbox.appendChild(closeButton);
  lightbox.appendChild(lightboxImg);
  document.body.appendChild(lightbox);

  let previousFocus = null;

  function openLightbox(project, button) {
    previousFocus = button;

    lightboxImg.src = project.img;
    lightboxImg.alt = project.title;

    lightbox.classList.add('lightbox--open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    closeButton.focus();
  }

  function closeLightbox() {
    if (!lightbox.classList.contains('lightbox--open')) return;

    lightbox.classList.remove('lightbox--open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    setTimeout(function () {
      lightboxImg.removeAttribute('src');
    }, 300);

    if (previousFocus) {
      previousFocus.focus();
    }
  }

  closeButton.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeLightbox();
    }
  });

  // Создание карточек фотографий
  projects.forEach(function (project) {
    const card = document.createElement('button');

    card.className = 'gallery-card';
    card.type = 'button';
    card.setAttribute(
      'aria-label',
      'Посмотреть работу: ' + project.title
    );

    const img = document.createElement('img');
    img.src = project.img;
    img.alt = project.title;
    img.className = 'gallery-card__img';
    img.loading = 'lazy';
    img.decoding = 'async';

    img.onerror = function () {
      card.classList.add('gallery-card--error');
      img.alt = 'Не удалось загрузить изображение: ' + project.title;
    };

    const info = document.createElement('div');
    info.className = 'gallery-card__info';

    const title = document.createElement('h3');
    title.className = 'gallery-card__title';
    title.textContent = project.title;

    info.appendChild(title);
    card.appendChild(img);
    card.appendChild(info);

    card.addEventListener('click', function () {
      if (!img.complete || img.naturalWidth === 0) return;
      openLightbox(project, card);
    });

    grid.appendChild(card);
  });
})();