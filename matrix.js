// matrix.js
(function () {
  const matrixBg = document.getElementById('matrixBg');
  if (!matrixBg) return;

  const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノ';
  const columns = 30;
  const rows = 40;

  for (let i = 0; i < columns; i++) {
    const col = document.createElement('span');
    col.style.left = Math.random() * 100 + '%';
    col.style.animationDuration = (8 + Math.random() * 10) + 's';
    col.style.animationDelay = (-Math.random() * 15) + 's';

    let str = '';
    for (let j = 0; j < rows; j++) {
      str += chars[Math.floor(Math.random() * chars.length)] + '<br>';
    }
    col.innerHTML = str;
    matrixBg.appendChild(col);
  }
})();