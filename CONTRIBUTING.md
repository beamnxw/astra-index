# Contributing to GPT 6.3 Astra Atlas

[Suggest a resource](https://github.com/beamnxw/astra-index/issues/new?template=resource.md) or [report a problem](https://github.com/beamnxw/astra-index/issues/new?template=bug.md). For a broken link or a credit correction, use **Share link** on the card and include the original source.

## Add a resource

1. Search the [library](https://beamnxw.github.io/astra-index/) for the title and source. Update an existing entry when the creator has moved it. Keep its ID so old links and bookmarks still work.
2. Use the original public URL, a creator credit, and a short English description of what readers can learn or do. Only attribute a project to a particular model when its creator or an official source confirms that connection.
3. Choose one primary section. A game belongs in Games, a cinematic trailer in 3D & Motion, and a breakdown of how agents collaborated in AI Teams. Use tags for secondary topics. Reserve Official for OpenAI publications.
4. Add the record in [resources.js](docs/resources.js). The [core catalog](docs/catalog.js) owns the section keys, collections, featured items, and aliases. [community.js](docs/community.js) holds the imported selection and its media credits.
5. Run `npm run library` and `npm test`. Commit the updated section pages and README counts with your data change. The files under [library/](library/) are generated.

### Record format

Use a stable lowercase `id` with hyphens. Include `title`, `author`, `categories` with one section key, `tags`, `summary`, `source`, and an `added` date in `YYYY-MM-DD` format. See [a complete set of examples](docs/resources.js).

| Optional field | When to use it |
| --- | --- |
| `demo`, `demoLabel`, `code` | A runnable project, custom action label, or repository |
| `image`, `imageCredit` | An authorized still and its credit |
| `previewVideo`, `video` | Direct HTTPS MP4 for the inline player, or a YouTube ID in `video` |
| `prompt` | A brief you can share in full. Otherwise link to the creator’s instructions. |

For every video, add its rounded length in seconds to [durations.js](docs/durations.js). Test playback from both the cover and the detail view. Keep the document’s no-referrer policy for direct media. The YouTube player sends the site origin for identification.

## Development

Use Node.js 22 or later for the commands below. The catalog tests and Markdown generator use only built-in Node.js modules.

```sh
npm run library
npm test
```

The [React image reveal](src/image-reveal.jsx) loads on demand. To rebuild it after editing the component or its dependencies, run the following commands.

```sh
npm ci
npm run build
```

Serve the committed site with `python -m http.server 8080 --bind 127.0.0.1 --directory docs`. Open [the local site](http://127.0.0.1:8080/). For interface changes, check narrow and wide screens, both themes, keyboard controls, and reduced motion. Test a search, a bookmark, and a shared link. For carousel changes, check Stack, Fan, Orbit, and Reveal frame.

GitHub Pages serves `main` from `/docs`. Commit rebuilt bundles from `docs/assets/` when they change. If a changed static file has a versioned URL in [index.html](docs/index.html), update its version. Forks can change the public URLs in the README, catalog, site metadata, and [directory generator](scripts/library.cjs).

## Credits

- [@beamnxw](https://x.com/beamnxw) curates the library and supplied the profile artwork.
- [Flowith’s CC0 Astra index](https://github.com/flowith-ai/awesome-gpt-6.3-astra) supplied selected project references. Original stills and clips remain on their creators’ media hosts unless otherwise credited.
- Peter Gostev’s [C++ 3D Styles demo](https://github.com/petergpt/cpp-3d-styles/releases/tag/v1.0.0) provided scene 503, *Wet streets at night*, and scene 113, *The Weight of Half a Sun*. See the [film license](docs/assets/cpp-styles-film-license.txt). The [Wet enamel and brass example](https://github.com/petergpt/cpp-3d-styles/tree/main/examples/wet-enamel) supplied its own still under the project’s MIT No Attribution license.
- The featured reveal uses [Image FX](https://libraries.dev/image.html), React, and Three.js. A Canvas 2D fallback handles unsuitable WebGL renderers. Reduced motion switches frames directly.
