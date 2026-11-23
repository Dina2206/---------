// gallery.js
(function () {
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

  // Создаем лайтбокс
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  
  // ИЗМЕНЕНИЕ: Используем <button> вместо <span> для крестика
  lightbox.innerHTML = '<button class="lightbox__close" type="button" aria-label="Закрыть">✕</button>';
  
  const lightboxImg = document.createElement('img');
  lightboxImg.className = 'lightbox__img';
  lightbox.appendChild(lightboxImg);
  document.body.appendChild(lightbox);

  function closeLightbox() {
    lightbox.classList.remove('lightbox--open');
    setTimeout(() => { lightboxImg.src = ''; }, 300);
  }

  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox || e.target.classList.contains('lightbox__close')) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && lightbox.classList.contains('lightbox--open')) {
      closeLightbox();
    }
  });

  // Генерируем карточки
  projects.forEach(function (project) {
    const card = document.createElement('div');
    card.className = 'gallery-card';
    card.style.cursor = 'pointer';
    card.setAttribute('aria-label', 'Посмотреть работу: ' + project.title);

    const img = document.createElement('img');
    img.src = project.img;
    img.alt = project.title;
    img.className = 'gallery-card__img';
    img.loading = 'lazy';
    
    img.onerror = function () {
      img.style.display = 'none';
      card.classList.add('gallery-card--error');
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
      lightboxImg.src = project.img;
      lightboxImg.alt = project.title;
      lightbox.classList.add('lightbox--open');
    });

    grid.appendChild(card);
  });
})(); 