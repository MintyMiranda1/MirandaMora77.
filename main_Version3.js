// Dynamic manifest-based loader + score receiver
document.addEventListener('DOMContentLoaded', () => {
  const listEl = document.getElementById('gameList');
  const iframe = document.getElementById('gameFrame');
  const title = document.getElementById('playerTitle');
  const authorEl = document.getElementById('playerAuthor');
  const scoreEl = document.getElementById('playerScore');

  let manifest = [];
  let currentIndex = -1;

  // Load manifest.json to populate the games list
  fetch('games/manifest.json')
    .then(r => {
      if (!r.ok) throw new Error('Failed to load manifest');
      return r.json();
    })
    .then(data => {
      manifest = Array.isArray(data) ? data : [];
      if (manifest.length === 0) {
        // Fallback: keep sample game if manifest empty
        manifest = [{
          title: "Sample: Dodge Squares",
          src: "games/sample-game.html",
          author: "Local Example",
          license: "MIT",
          thumb: ""
        }];
      }
      renderList();
      // Auto-select first
      selectGame(0);
    })
    .catch(err => {
      console.warn('Could not load games/manifest.json — using built-in sample.', err);
      // fallback single sample
      manifest = [{
        title: "Sample: Dodge Squares",
        src: "games/sample-game.html",
        author: "Local Example",
        license: "MIT",
        thumb: ""
      }];
      renderList();
      selectGame(0);
    });

  function renderList() {
    listEl.innerHTML = '';
    manifest.forEach((g, i) => {
      const li = document.createElement('li');
      li.className = 'game-item';
      li.dataset.index = String(i);

      const titleDiv = document.createElement('div');
      titleDiv.textContent = g.title;
      titleDiv.style.fontWeight = '600';

      const metaDiv = document.createElement('div');
      metaDiv.style.fontSize = '12px';
      metaDiv.style.color = 'var(--muted)';
      metaDiv.textContent = (g.author ? g.author + ' • ' : '') + (g.license || '');

      li.appendChild(titleDiv);
      li.appendChild(metaDiv);

      li.addEventListener('click', () => selectGame(i));
      listEl.appendChild(li);
    });
  }

  function selectGame(index) {
    if (index < 0 || index >= manifest.length) return;
    currentIndex = index;
    const g = manifest[index];
    // update UI
    title.textContent = g.title;
    authorEl.textContent = g.author ? `by ${g.author}` : '';
    scoreEl.textContent = 'Score: 0';
    // set iframe src
    iframe.src = g.src;
    // highlight
    Array.from(listEl.children).forEach(li => li.classList.remove('active'));
    const active = listEl.querySelector(`li[data-index="${index}"]`);
    if (active) active.classList.add('active');
  }

  // receive score messages from games (same behavior as before)
  window.addEventListener('message', (ev) => {
    try {
      const data = typeof ev.data === 'string' ? JSON.parse(ev.data) : ev.data;
      if (data && data.type === 'score' && typeof data.value === 'number') {
        scoreEl.textContent = 'Score: ' + data.value;
      } else if (typeof data === 'number') {
        scoreEl.textContent = 'Score: ' + data;
      }
    } catch (e) {
      // ignore non-JSON messages
    }
  }, false);
});