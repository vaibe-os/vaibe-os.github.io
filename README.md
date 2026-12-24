# vAIbe-OS website

[English](https://vaibe-os.github.io/) · [Русский](https://vaibe-os.github.io/ru/) · [CLI](https://github.com/vaibe-os/cli)

The public site explains personal projects and team handoffs and links to the CLI. GitHub Pages serves the committed `docs/` directory from `main`.

## Build and preview

From the repository root with Node.js 22+ and Python 3, run

```sh
node build.mjs
python3 -m http.server 8080 --bind 127.0.0.1 --directory docs
```

Open http://127.0.0.1:8080/ and http://127.0.0.1:8080/ru/. The pages work without JavaScript. Theme selection, notebook tabs, section-aware language links and clipboard buttons enhance the static HTML.

## Translations

Copy `src/en.json` to `src/<language>.json`, using a two-letter language code and optional region, e.g. `pt-BR`. Translate the strings and preserve the order of arrays. A vertical bar separates the label from the value on a notebook line. Keep commands, paths and version names intact. The generator discovers locales, checks top-level keys, adds language links and emits one page per language. English stays at the root.

[Contributing](CONTRIBUTING.md) · [Changes](CHANGELOG.md) · [MIT license](LICENSE)
