# AsVished architecture

## Overview

This repository is a set of static sites published from the repository root. Each experience owns its HTML, CSS, JavaScript, media, and documentation. `index.html` forwards to the minimal landing page in `landing/`; the former page catalog remains in `home/`. No build system or backend is required.

## Folder map

```text
landing/              Minimal loading page and footer navigation
home/                 Catalog page and its CSS
about-me/             Developer portfolio
  styles.css          Portfolio styles
  app.js              Portfolio interactions
asVished/             Wedding home, invitation, live links, gallery
  assets/images/      Wedding photos and event logos shared by pages
  assets/audio/       Wedding invitation music
  css/                Wedding page stylesheets
  js/gallery.js       Wedding gallery slideshow
  js/legacy/          Older, unconnected guest-list examples
wordfall/             Typing game
  assets/audio/       Background tracks and sound effects
  css/                Game styles
  js/                 Game behavior
valentine-quiz/       Valentine quiz
  assets/images/      Quiz artwork
  assets/audio/       Quiz sounds
  css/                Quiz styles
  js/                 Quiz behavior
workout-plan/         Four-day workout page
  assets/images/      Exercise GIFs
  css/                Workout styles
  js/                 Page interactions
docs/                 Repository-level architecture and workflow
```

Each experience folder has a `README.md` and `FUNCTIONS.md`. Wedding subpages share one asset collection rather than carrying copies of the same photos.

## Entry points and compatibility

| Experience | Canonical entry point |
| --- | --- |
| Minimal landing page | [`landing/index.html`](../landing/index.html) |
| Catalog | [`home/index.html`](../home/index.html) |
| About Me portfolio | [`about-me/index.html`](../about-me/index.html) |
| Wedding home | [`asVished/index.html`](../asVished/index.html) |
| Wedding invitation | [`asVished/invitation/index.html`](../asVished/invitation/index.html) |
| Wedding livestreams | [`asVished/live/index.html`](../asVished/live/index.html) |
| Wedding gallery | [`asVished/gallery/index.html`](../asVished/gallery/index.html) |
| Wordfall | [`wordfall/index.html`](../wordfall/index.html) |
| Valentine quiz | [`valentine-quiz/index.html`](../valentine-quiz/index.html) |
| Workout plan | [`workout-plan/index.html`](../workout-plan/index.html) |

Root-level pages such as `asVished.html`, `invite.html`, `gallery.html`, `typing-test.html`, and `workoutplan.html` remain as redirect shims for old bookmarks and links. `gallary.html` is also retained as a redirect for the historical misspelling. The former `suprizee/index.html` path redirects to the Valentine app.

## Data and external services

There are no local video files or configured database. Livestreams and RSVP are external links; RSVP is hosted by WithJoy. Wordfall word categories are defined in `wordfall/js/game.js`. The older scripts in `asVished/js/legacy/` point at placeholder database URLs and are not loaded by the current pages.

## Preview and deployment

Run `python3 -m http.server 8000` from the repository root and open <http://localhost:8000/>. Keep the directory layout and relative asset paths intact when deploying. GitHub Pages can publish `main` from `/(root)` without a build command.
