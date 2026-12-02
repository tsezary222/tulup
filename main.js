// Each player owns one folder. A filled card is discovered without editing the home page.
for (const [index, tile] of [...document.querySelectorAll('.player-tile')].entries()) {
  const number = index + 1;
  fetch(`players/${number}/index.html`, {cache: 'no-store'})
    .then(response => { if (!response.ok) throw new Error('Missing card'); return response.text(); })
    .then(html => {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      if (doc.body?.dataset.slot === 'empty') return;
      const name = doc.querySelector('h1')?.textContent?.trim() || doc.title.trim() || `Игрок ${number}`;
      tile.classList.add('filled');
      tile.querySelector('.tile-name').textContent = name.slice(0, 60);
      tile.querySelector('.tile-status').textContent = 'Открыть карточку';
      const avatar = doc.querySelector('img[data-player-avatar]');
      if (avatar?.getAttribute('src')) {
        const image = document.createElement('img');
        image.src = new URL(avatar.getAttribute('src'), new URL(`players/${number}/`, location.href)).href;
        image.alt = '';
        image.loading = 'lazy';
        tile.querySelector('.tile-visual').replaceChildren(image);
      } else {
        const frame = document.createElement('iframe');
        frame.src = `players/${number}/`;
        frame.title = `Превью карточки игрока ${number}`;
        frame.loading = 'lazy';
        frame.tabIndex = -1;
        frame.setAttribute('aria-hidden', 'true');
        tile.querySelector('.tile-visual').replaceChildren(frame);
      }
    })
    .catch(() => { tile.querySelector('.tile-status').textContent = 'Ожидаем карточку'; })
    .finally(() => tile.classList.remove('loading'));
}
