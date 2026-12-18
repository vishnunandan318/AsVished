# AsVished

AsVished is a collection of static pages organized as small, independent experiences. The [root landing page](./landing/index.html) is AsVish'ed Home, a snowy bougainvillea tree with links to the pages and projects. Browse the [catalog](./home/index.html) for the full directory.

## Pages

### Wedding — [`wedding/`](./wedding/README.md)

- [Wedding home](./wedding/index.html)
- [RSVP](https://withjoy.com/AsVished/welcome) (hosted by WithJoy)
- [Invitation](./wedding/invitation/index.html)
- [Livestream links](./wedding/live/index.html)
- [Photo gallery](./wedding/gallery/index.html)

### Other experiences

- [Wordfall typing game](./wordfall/README.md)
- [Valentine quiz](./valentine-quiz/README.md)
- [Workout plan](./workout-plan/README.md)
- [About Me portfolio](./about-me/README.md)

Each experience has a `README.md` and `FUNCTIONS.md` describing its files and behavior. See the [architecture guide](./docs/architecture.md) for the repository map and the [branching workflow](./docs/branching.md) for contribution guidance.

## Run locally

Serve the repository root so its relative page and media links work:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000/>. The project uses static HTML, CSS, and JavaScript; there is no build step or package installation.

## Deploy

GitHub Pages can publish the repository root directly. In **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/(root)`, then save. No build command is needed.
