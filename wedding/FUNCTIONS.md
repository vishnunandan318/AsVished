# Wedding page behavior

## Current pages

- `index.html` presents the wedding details and dashboard links to RSVP, the invitation, livestreams, and gallery.
- `invite.html` forwards to the canonical `invitation/index.html` page.
- `invitation/index.html` presents the invitation and attempts to autoplay `assets/audio/intro-song.mp3`. Browsers may require a user gesture before playing audio. Its button returns to the wedding home.
- `live/index.html` displays event logos linked to the corresponding YouTube streams.
- `gallery/index.html` presents the slideshow and an external engagement video link.

Wordfall remains a separate project and is linked from the main catalog and AsVish'ed Home, not from this wedding dashboard.

## Gallery JavaScript

- `showSlides()` hides every slide, displays the next one, wraps back to the first slide, and schedules the next change after five seconds.
- `plusSlides(n)` adjusts the current slide by the requested amount and immediately refreshes the slideshow.

## Legacy JavaScript

`js/legacy/home.js` defines `GuestListManager` for guest submissions and visit counting. `js/legacy/document.js` attaches a separate guest form handler. These files are not included by any current page and their `your-database-url.com` endpoints are placeholders; they do not provide a working RSVP backend.
