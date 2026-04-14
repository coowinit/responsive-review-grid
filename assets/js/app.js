
(function () {
  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function createSvgUse(symbolId) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('viewBox', '0 0 18 18');

    const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', `#${symbolId}`);
    use.setAttribute('href', `#${symbolId}`);
    svg.appendChild(use);

    return svg;
  }

  function createStar(symbolId, className) {
    const star = document.createElement('span');
    star.className = `star ${className}`;
    star.appendChild(createSvgUse(symbolId));
    return star;
  }

  function createStarRow(symbolId, className) {
    const row = document.createElement('span');
    row.className = className;

    for (let i = 0; i < 5; i += 1) {
      row.appendChild(createStar(symbolId, symbolId === 'star-filled' ? 'star--filled' : 'star--outline'));
    }

    return row;
  }

  function renderStars(element) {
    const raw = Number(element.dataset.rating || 0);
    const rating = clamp(raw, 0, 5);
    const fillWidth = `${(rating / 5) * 100}%`;

    element.innerHTML = '';
    element.setAttribute('role', 'img');
    element.setAttribute('aria-label', element.dataset.label || `评分 ${rating} / 5`);
    element.style.setProperty('--fill-width', fillWidth);

    const track = createStarRow('star-outline', 'stars-track');
    const fill = createStarRow('star-filled', 'stars-fill');

    element.appendChild(track);
    element.appendChild(fill);
  }

  document.querySelectorAll('.stars[data-rating]').forEach(renderStars);
})();
