# Office Break

Office Break is a frontend-only website for office workers who sit for long stretches. It runs one guided session of about three minutes and tells you what short activity to do next, so you stand up, look away from the desk, and move.

The page generates a steady beat in the browser with the Web Audio API. No audio file and no backend are required.

## What a session includes

1. **Stand and move** — stand up and shift your hips and body with the beat.
2. **Look far away** — look toward several distant points. On-screen targets mark where to look; click a target after you find it.
3. **Stretch your arms** — reach up, open wide, and fold with the on-screen cues.

The session clock is three minutes. You can pause or end early.

## Live site

The published frontend is at [https://bosprimigenious.github.io/office-break/](https://bosprimigenious.github.io/office-break/).

## How to run

From this folder, start any static file server. For example:

```sh
python3 -m http.server 8080
```

Then open [http://127.0.0.1:8080](http://127.0.0.1:8080) in a browser and press **Start session**. Browsers only allow generated sound after that click.

You can also open `index.html` directly, but a local server is more reliable.

## License

MIT. See [LICENSE](LICENSE).
