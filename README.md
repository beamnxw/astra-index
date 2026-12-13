# Astra Atlas

An independent catalog of projects, prompts, and engineering workflows for Codex × GPT‑6.3 Astra, curated by [@beamnxw](https://x.com/beamnxw).

[Browse Astra Atlas](https://beamnxw.github.io/astra-index/) · [Submit a resource](https://github.com/beamnxw/astra-index/issues/new?template=resource.md)

## Run locally

```sh
npm ci
npm run build
node --test test/catalog.test.cjs
python -m http.server 8080 --directory docs
```

Open `http://localhost:8080` to browse the catalog. Bookmarks and display preferences are stored in the browser.

## Catalog data

Choose the section that best describes what the reader will find. Put a playable prototype in Games, a film in 3D & Motion, and a walkthrough of agent collaboration in AI Teams. Reserve Solo Companies for founder resources and Official for OpenAI publications. Use tags for related topics. The nine section counts add up to the full library. Saved is a personal view.

The [catalog file](docs/catalog.js) defines sections, editorial collections, and core resources. The [community index](docs/community.js) adds selected projects and guides from [Flowith’s CC0 Astra index](https://github.com/flowith-ai/awesome-gpt-6.3-astra). The [resources file](docs/resources.js) contains additional creator projects, design tools, founder resources, and technical references. Each record has a unique `id`, a `title`, `author`, one primary section in the categories array, `tags`, a `summary`, a `source`, and an `added` date in `YYYY-MM-DD` format. Optional fields include `demo`, `code`, `video`, `previewVideo`, `image`, `imageCredit`, and `prompt`. A video can be a YouTube ID or a direct HTTPS video URL. Featured entries and collections refer to record IDs.

Link the original project and credit its creators. For a GPT‑6.3 case study, link the creator’s public explanation or an official source. Credit original stills and clips, which can be served directly from the creator’s public media host. Source-only resources use compact cards with their origin. The footer uses profile artwork supplied by @beamnxw.

The [React image reveal](src/image-reveal.jsx) uses Libraries.dev’s `ImageGeneration` and Three.js on the featured image. It loads on demand. A Canvas 2D mosaic handles unavailable or unsuitable WebGL renderers, including the ANGLE D3D11 backend. Reduced motion switches stills directly. `npm run build` writes the static browser bundle to `docs/assets`.

The featured carousel provides Stack, Fan, and Orbit layouts. Browse using its arrows, the left and right keys when the carousel has focus, or a horizontal swipe. Layout transitions follow the system’s reduced-motion preference.

Select Videos to see playable entries. The cover opens playback and the title opens details. Direct streams use native controls and load on demand. Keep the document’s no-referrer policy for embedded media. YouTube frames send the site origin for player identification. When adding a direct clip, include its rounded length in seconds in [durations.js](docs/durations.js). The player uses the actual stream metadata for playback.

Featured stills are from Peter Gostev’s [C++ 3D Styles demo](https://github.com/petergpt/cpp-3d-styles/releases/tag/v1.0.0), scene 503, *Wet streets at night*. The skill cover is scene 113, *The Weight of Half a Sun*. The [film license](docs/assets/cpp-styles-film-license.txt) accompanies the stills. The [Wet enamel and brass example](https://github.com/petergpt/cpp-3d-styles/tree/main/examples/wet-enamel) supplies its own project still under the repository’s MIT No Attribution license.

<a id="contributing"></a>
## Contribute a resource

Open an issue using the submission template, or propose a data change in a pull request. Include an original source, a short description, and one primary section. When a prompt lives on the creator’s site, link directly to it.

## Publish

GitHub Pages serves `main` from `/docs`. When hosting from a different account, update the `github` value in the catalog and the public links in this README.
