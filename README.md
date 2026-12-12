# Astra Index

An independent catalog of projects, prompts, and engineering workflows for Codex × GPT‑6.3 Astra.

[Browse Astra Index](https://beamnxw.github.io/astra-index/) · [Submit a resource](https://github.com/beamnxw/astra-index/issues/new?template=resource.md)

## Run locally

```sh
python -m http.server 8080 --directory docs
```

Open `http://localhost:8080` to browse the catalog. Bookmarks and display preferences are stored in the browser.

## Catalog data

The [catalog file](docs/catalog.js) defines the resources, sections, and editorial collections. Each record has a unique `id`, a `title`, `author`, arrays of `categories` and `tags`, a `summary`, a `source`, and an `added` date in `YYYY-MM-DD` format. Optional fields include `demo`, `code`, `video`, `image`, `imageCredit`, and `prompt`. A video can be a YouTube ID or a direct HTTPS video URL. Featured entries and collections refer to record IDs.

Link the original project and credit its creators. For a GPT‑6.3 case study, link the creator’s public explanation or an official source. Label Astra-family examples and general Codex guides so visitors can see what each resource covers. The site’s cover images are editorial illustrations created for Astra Index. Credited project media goes in a resource’s own preview.

<a id="contributing"></a>
## Contribute a resource

Open an issue using the submission template, or propose a data change in a pull request. Include an original source, a short description, and at least one section. When a prompt lives on the creator’s site, link directly to it.

## Publish

GitHub Pages serves `main` from `/docs`. When hosting from a different account, update the `github` value in the catalog and the public links in this README.
