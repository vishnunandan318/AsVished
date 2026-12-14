# Wordfall

Wordfall is the typing game at `index.html`. It supports **See & type** and **Listen & type** modes, word categories, a timed round, scoring, and sound controls.

## Files

- `index.html` — game interface.
- `css/game.css` — layout and game styling.
- `js/game.js` — word data, game loop, scoring, speech, and sound behavior.
- `assets/audio/` — idle/game background music and answer effects.

Word categories are defined in `js/game.js`. Listen mode uses the browser Web Speech API; it requires a browser with speech synthesis support. Music may require a click before playback. See [`FUNCTIONS.md`](./FUNCTIONS.md) for a map of the JavaScript functions.
