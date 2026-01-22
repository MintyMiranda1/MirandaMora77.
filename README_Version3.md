```markdown
# My Game Hub — Starter (manifest-enabled)

This project now supports a manifest so open-source or local games can be added without editing HTML.

What's changed
- games/manifest.json — a JSON array of games used to populate the UI.
- index.html and main.js — updated to load the manifest and show author/license info.
- The sample game (games/sample-game.html) is still included as a working example.

How to add games
1. Place each game under `games/<slug>/` and ensure its main HTML file is reachable (e.g. `games/2048/index.html`).
2. Add an entry to `games/manifest.json`:

{
  "title": "Game Title",
  "src": "games/your-game/index.html",
  "author": "Author Name",
  "license": "License (e.g. MIT)",
  "thumb": "games/thumbs/your-game.png",
  "source_url": "https://github.com/author/repo"
}

3. Include a LICENSE file in the game's folder if the game is third-party. Add a credit line in the manifest (`author` and `source_url`).

Integrating open-source games
- I can fetch and integrate specific open-source games for you and add their LICENSE files and credits. Tell me which games to include (examples: 2048, a Tetris clone, a Flappy Bird clone, Snake) and how many.
- I'll only integrate games with compatible open-source licenses and include proper attribution.

Deployment
- Serve as a static site (GitHub Pages, Netlify, Vercel). If games use same-origin features they should be in the same repo so iframe sandboxing works.
- For best results host the site on a server rather than opening files via file://.

Legal and network note
- I will not help to bypass network or school filters. Only add games you wrote, have permission to publish, or are explicitly licensed for public redistribution. Respect game authors' licenses.

Next steps
- I can add a manifest of external open-source games or package chosen games into the repo. I can also prepare a ZIP for Netlify drag-and-drop deploy.
```