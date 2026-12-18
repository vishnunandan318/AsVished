# AsVished architecture

## Overview

This repository is a set of static sites published from the repository root. Each experience owns its HTML, CSS, JavaScript, media, and documentation. `index.html` forwards to AsVish'ed Home in `landing/`; the page directory remains in `home/`. The landing page uses inline SVG and CSS for its tree and snowfall, with no build system or backend required.

## Folder map

```text
landing/              AsVish'ed Home with project links and CSS snowfall
home/                 Catalog page and its CSS
about-me/             Developer portfolio
  styles.css          Portfolio styles
  app.js              Portfolio interactions
wedding/              Wedding dashboard, invitation, live links, gallery
  invite.html         Invitation redirect alias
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
| AsVish'ed Home | [`landing/index.html`](../landing/index.html) |
| Catalog | [`home/index.html`](../home/index.html) |
| About Me portfolio | [`about-me/index.html`](../about-me/index.html) |
| Wedding home | [`wedding/index.html`](../wedding/index.html) |
| Wedding invitation | [`wedding/invitation/index.html`](../wedding/invitation/index.html) |
| Wedding livestreams | [`wedding/live/index.html`](../wedding/live/index.html) |
| Wedding gallery | [`wedding/gallery/index.html`](../wedding/gallery/index.html) |
| Wordfall | [`wordfall/index.html`](../wordfall/index.html) |
| Valentine quiz | [`valentine-quiz/index.html`](../valentine-quiz/index.html) |
| Workout plan | [`workout-plan/index.html`](../workout-plan/index.html) |

The root `asVished.html` and `asVished-live.html` files remain as compatibility redirects into `wedding/`. The wedding invitation alias is `wedding/invite.html`; the root `gallery.html`, `gallary.html`, `typing-test.html`, and `workoutplan.html` aliases have been removed. Wordfall remains under `wordfall/`. The former `suprizee/index.html` path redirects to the Valentine app.

## Data and external services

There are no local video files or configured database. Livestreams and RSVP are external links; RSVP is hosted by WithJoy. Wordfall word categories are defined in `wordfall/js/game.js`. The older scripts in `wedding/js/legacy/` point at placeholder database URLs and are not loaded by the current pages.

## Preview and deployment

Run `python3 -m http.server 8000` from the repository root and open <http://localhost:8000/>. Keep the directory layout and relative asset paths intact when deploying. GitHub Pages can publish `main` from `/(root)` without a build command.
