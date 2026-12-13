
'use strict';

(() => {
  const matrixBg = document.getElementById('matrixBg');

  if (!matrixBg) return;

  // Учитываем настройки уменьшения анимации
  const prefersReducedMotion = window.matchMedia?.(
    '(prefers-reduced-motion: reduce)'
  );

  if (prefersReducedMotion?.matches) return;

  // Символы для эффекта Matrix
  const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノ';

  // Количество столбцов зависит от ширины экрана
  const screenWidth = window.innerWidth;

  const columns = Math.min(
    30,
    Math.max(10, Math.floor(screenWidth / 45))
  );

  const rows = 40;

  // Создаём столбцы через DOM
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < columns; i++) {
    const column = document.createElement('span');

    column.className = 'matrix-column';

    column.style.left = `${Math.random() * 100}%`;
    column.style.animationDuration = `${8 + Math.random() * 10}s`;
    column.style.animationDelay = `${-Math.random() * 15}s`;

    // Генерируем символы без innerHTML
    const characters = [];

    for (let j = 0; j < rows; j++) {
      const randomIndex = Math.floor(
        Math.random() * chars.length
      );

      characters.push(chars[randomIndex]);
    }

    column.textContent = characters.join('\n');

    fragment.appendChild(column);
  }

  matrixBg.appendChild(fragment);
})();
