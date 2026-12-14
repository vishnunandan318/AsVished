# Portfolio interaction guide

All interactions are in `app.js`.

- `setView(view)` toggles between Executive / Recruiter and Systems / Architecture copy and updates button accessibility state.
- The mobile menu button opens and closes the navigation and keeps its `aria-expanded` and label in sync.
- The email-copy action writes the public email to the clipboard when permitted and reports success or the reason copying failed.
- An `IntersectionObserver` reveals sections as they enter the viewport. If the browser lacks support or reduced motion is requested, content remains visible without the animation.
- In-page navigation uses native anchor links and CSS smooth scrolling; reduced-motion preferences disable smooth scrolling and reveal transitions.
