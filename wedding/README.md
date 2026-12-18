# Wedding pages

This folder contains the wedding home dashboard, invitation, event livestream links, and photo gallery. These pages share media in `assets/` rather than keeping duplicate copies beside each page.

## Files

- `index.html` — wedding home and navigation.
- `invite.html` — friendly redirect to the canonical invitation page.
- `invitation/index.html` — invitation card and intro music.
- `live/index.html` — external livestream links with event logos.
- `gallery/index.html` — wedding slideshow and engagement video link.
- `assets/images/` — wedding photos and event logos.
- `assets/audio/` — invitation music. `intro-song-duplicate.mp3` is retained from the old layout; the invitation uses `intro-song.mp3`.
- `css/` and `js/` — extracted page styles and gallery behavior.
- `js/legacy/` — old guest-list and visit-counter examples; they are not loaded by these pages.

RSVP is hosted externally by [WithJoy](https://withjoy.com/AsVished/welcome). See [`FUNCTIONS.md`](./FUNCTIONS.md) for the page behaviors and legacy script notes.
