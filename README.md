# PRIX frontend

The landing page is an independent static project. It does not install a GitHub Action, modify a pull request, or call an AI provider. The sample review runs entirely in the browser.

## Preview

Open `index.html` directly, or run the following from the `frontend` directory with Node.js 18 or newer.

```sh
npm run dev
```

The local preview listens on [127.0.0.1:4173](http://127.0.0.1:4173/). Set `PORT` to change the port. All runtime assets are included. There is no dependency installation step.

## Publish

Run `npm run build`. Upload the contents of `dist/` to a static host. For GitHub Pages in a repository with other projects, choose GitHub Actions as the Pages source and upload `frontend/dist/` as the Pages artifact. The site uses relative links so it can run under a repository subpath.

Optionally set `SITE_URL` to the full site URL, including its subpath, before building. The build will make the social preview image URL absolute. The website needs no API keys or environment secrets.

## Opening sequence

On both desktop and phones, the intro plays automatically on load, refresh, and Reset. Scrolling, swiping, or pressing a navigation key during the sequence finishes it immediately. The circuit lights continue while the chip is visible. The animation plays 241 vector frames, from 0 through 240. The tile connects at frame 152. The dust, lighting and headline follow. The opening uses the same ivory backdrop in both themes. The selected theme appears as the panels come into view.

Use **Skip intro** or Escape to reach the hero immediately. **Replay** returns to the first frame and replays the automated intro. Refreshing from any section also starts at the beginning. On a new visit the site clears URL fragments so a previously selected section cannot hide the opening. Reduced motion softens the opening and uses larger typing increments. The integrations row moves continuously.

The repository rules panel has layered cloud edges. Other section boundaries have single SVG contours. The workspace beam runs continuously and brightens with each sample test. In the FAQ, press `/` to focus search, choose a topic, or open any question. Answers expand independently in each column.

## Try the review

The three panels share edges at all breakpoints. **Try the fix** changes the zero-quantity receipt from $25 to $0. **Watch demo** opens the four-step walkthrough. **Add to GitHub** opens the workflow builder.

On phones and desktops the review stays in view as scrolling advances or rewinds steps 1–4. The progress bar follows scroll position. Code types automatically when the active step changes. Tap a number or use the arrow keys to jump to another step.

On the hero, the GitHub tile opens the repository. The branch, code and check tiles open the impact map, workflow builder and sample review. The center chip switches the sample receipt between the original and fixed totals. The speaker toggles synthesized click sounds. The setting is saved on this device.

The impact map follows a value from cart to checkout and receipt, then repeats with the suggested change. Select the processor or a junction to inspect its calculation. Select a file, operator or quantity to inspect its state. The trace continues after a few seconds unless paused. Each demo has its own state.

The setup workspace types the YAML and sample JavaScript automatically when the editor comes into view. The demo repeats automatically. The scripted terminal reproduces the failure with `test 0`, applies `fix` and checks `test 2`. Pause, resume or replay it from the top bar. Editing the controls or focusing the terminal hands the demo over to you. Expand the editor to read long lines. Press Escape to restore the page. Switch providers or change review options to regenerate `prix.yml`, then copy or download the result.

The terminal supports a fixed set of commands. It does not run arbitrary input, connect to GitHub, or send source code anywhere.

| Command | Result |
| --- | --- |
| `test 0` | Reproduce the incorrect $25 charge for a zero quantity. |
| `fix` | Replace `\|\|` with `??` in the sample and rerun the test. |
| `test 2` or `test missing` | Check normal quantities and the fallback value. |
| `reset` | Restore the original sample and rerun its test. |
| `open cart.js` or `open prix.yml` | Change the visible file. |
| `status`, `help`, `clear` | Inspect settings, list commands, or clear the output. |

Use the up and down arrows to recall commands. The motion control in the hero pauses the illustration. The IDE has a separate playback control.

## Project structure

```text
frontend/
├── index.html          # Page content, SVG sprite, workflow scenes, starter YAML, FAQ
├── package.json        # npm scripts (dev, start, build, draw, landscape)
├── src/
│   ├── styles/         # style, themes, sections, experience, studio, passages, network, workbench, dark, horizon
│   └── scripts/        # main, motion, experience, studio, passages, network, workbench, horizon
├── assets/
│   ├── fonts/          # Self-hosted .woff2 fonts
│   ├── images/         # paper.svg, prix.svg, social.png, waterfront.svg
│   ├── vendor/         # gsap.min.js, ScrollTrigger.min.js, lenis.min.js
│   └── licenses/       # Font and library licenses
├── tools/              # build.mjs, serve.mjs, draw.mjs, landscape.mjs
└── dist/               # Production static build mirroring the root layout
```

- `index.html` holds page content, the SVG sprite, workflow scenes, the starter YAML, and the FAQ.
- `src/styles/style.css` sets typography, colors, navigation, hero artwork, and responsive breakpoints.
- `src/styles/sections.css` styles the walkthrough, architecture diagrams, setup, and FAQ.
- `src/scripts/main.js` controls navigation, the walkthrough, the sample calculator, and provider-specific YAML. The code uses native scrolling on touch screens. A local copy of Lenis smooths mouse-wheel input. Reduced motion disables scroll smoothing and reduces the number of typing frames.
- `tools/draw.mjs` defines the isometric artwork. Run `npm run draw` after editing the generator to rebuild the inline illustration and `assets/images/prix.svg`. Preserve the machine comment markers in `index.html`. The separate social image is a 1200 × 630 browser capture.
- `tools/landscape.mjs` draws the layered waterfront base (`assets/images/waterfront.svg`). Run `npm run landscape` to regenerate it. The sky, rising sun, and animated clouds, birds, boats, walkers, animals, lights, and water ripples live in `src/styles/horizon.css` and `src/scripts/horizon.js`.
- `src/styles/workbench.css` and `src/scripts/workbench.js` extend `#setup` into a 4-zone IDE workbench with an interactive Git DAG commit tree, split/unified diff viewer, MCP context bundle preview, and PR checks.
- `src/styles/dark.css` implements the unified obsidian + satin-volt dark mode system (keeping light mode separate and untouched).
- `assets/` organizes self-hosted fonts (`fonts/`), images and SVGs (`images/`), third-party runtime libraries (`vendor/`), and their licenses (`licenses/`).
- `src/scripts/experience.js` and `src/styles/experience.css` handle the quantity probe, FAQ search and topic filters, theme selector, configuration controls, and contact area. Replace `hello@prix.example` in `index.html` and remove the placeholder label when a public address is ready. The GitHub issue link works independently.
- `src/styles/themes.css` defines dark mode. The page always starts in light mode by default and saves explicit theme choices locally in this browser.
- `src/scripts/motion.js` projects the tile into the SVG board and controls the automated opening animation, the chip’s landing, the circuit lights, scroll cues, and sequential typing in each review step.
- `src/scripts/passages.js` and `src/styles/passages.css` handle the logo loop, the transitions between sections, the workspace beam and the responsive FAQ layout.
- `src/scripts/network.js` and `src/styles/network.css` handle the hero shortcuts, sound preferences, interactive map, SVG routes and canvas lights.
- `src/scripts/studio.js` runs the sample cart, editor playback and terminal commands. `src/styles/studio.css` styles the hero, workspace, annotations, contact area and footer.

## Product context

The page describes [PRIX](https://github.com/Rachit-Tiwari-7/PRIX) at [the reviewed revision](https://github.com/Rachit-Tiwari-7/PRIX/tree/22c4daf251ed1c87567ce67278546f25bd894056). The workflow is an example for same-repository pull requests using a provider secret in GitHub Actions. Review the [Action inputs](https://github.com/Rachit-Tiwari-7/PRIX/blob/main/action.yml), [checkout configuration](https://github.com/actions/checkout), and available models in your provider account before enabling it. The snippet does not enable Remedy PR creation. The checks available on a runner depend on the project and installed tooling.

Storefront PR #284, the code, the retry, and the amounts are illustrative. The walkthrough demonstrates how JavaScript handles a zero quantity with `||` and `??`. It does not run a model or a CI job.

## Review notes

The workflow builder preserves the full Action revision when copying or downloading. Only the on-screen label is shortened. The provider and checkboxes are local controls. The eight combinations of provider, inline review, and replies were downloaded and parsed as YAML. Live provider access and the Action itself were not tested.

Local Chromium checks compared intermediate frames in both scroll directions and covered desktop and phone sizes from 320 to 1920 pixels, theme persistence, reduced motion, step controls, playback, input changes, applying and undoing the sample, the impact map, editor, terminal, navigation, FAQ filters, and the workflow download. The copy handler was checked against an in-memory clipboard.

## Credits

PRIX artwork and interface drawings are custom SVG. Third-party GitHub, OpenAI, TypeScript, Python, and Go marks come from [Simple Icons](https://simpleicons.org/) and belong to their respective owners. The fonts are Bricolage Grotesque, Newsreader, Geist, and IBM Plex Mono from Fontsource under the SIL Open Font License. Smooth scrolling uses [Lenis 1.3.32](https://github.com/darkroomengineering/lenis). Animation uses [GSAP 3.15.1 and ScrollTrigger](https://gsap.com/community/standard-license/).
