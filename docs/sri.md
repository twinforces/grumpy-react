# Subresource Integrity

**Why:** SkyControl did not load unsigned JavaScript from a CDN and hope. Browsers can refuse a script whose bytes do not match a published hash. That feature is **Subresource Integrity (SRI)** — `integrity="sha384-…"` on `<script>` and stylesheet `<link>`. Webpack’s plugin is `webpack-subresource-integrity`. This is not npm lockfile `integrity`, and it is not a Content Security Policy hash (CSP is a second belt; SRI pins the file).

**What:** The Pages demo is a webpack production build. HtmlWebpackPlugin injects assets with SHA-384 SRI and `crossorigin="anonymous"`. The same bytes are listed in `SHA256SUMS` (hex, GitHub release) and `sri.json` (W3C `sha384-` form). React is bundled. Nothing is fetched from unpkg.

**How:** `demo/webpack.config.js`. `PUBLIC_PATH=/grumpy-react/` for [twinforces.github.io/grumpy-react](https://twinforces.github.io/grumpy-react/). Local: `PUBLIC_PATH=/ npm run build --prefix demo`. If the file on the wire does not match the hash in the HTML, the browser does not run it.
