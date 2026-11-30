# yaegerbomb42.github.io

Live showcase hub: **https://yaegerbomb42.github.io**

A single-page arena that hosts 35 recovered apps as live pods. Most pods are
the original app source staged under `apps/<slug>/`; the hub itself is a
React/Vite build.

## Structure

```
index.html          hub shell
assets/             hub JS + CSS bundles
apps/<slug>/        staged original apps (self-contained, relative paths)
.nojekyll           required so GitHub Pages serves files verbatim
```

## API

Pods that need a backend call the public API at:

```
https://147-224-158-118.sslip.io/api
```

An injected fetch/XHR bridge in each staged `index.html` rewrites `/api/*`
and legacy `localhost` origins to that host, so apps work unchanged when
served from GitHub Pages.

Routes: `/api/health`, `/api/llm/chat`, `/api/chat/completions` (SSE
streaming supported), `/api/generate`, `/api/studio/chat`,
`/api/generate-narration`, `/api/vision/detect`, `/api/swarm/*`,
`/api/mynow/*`, `/api/3d/generate`, `/api/games/*`, `/api/entries`,
`/api/barcode/:code`, `/api/leaderboard`, `/api/feedback`, `/api/bucket`.

## Deploy

Built from the `arena/` project:

```bash
cd arena && npm run build
rsync -a --delete --exclude='.git' dist/ ../yaegerbomb42.github.io/
```

`arena/public/.nojekyll` and `arena/public/README.md` keep both files alive
across the `--delete` sync.

## Notes

- No API keys live in this repo. All provider keys stay on the VPS in
  `/home/ubuntu/yaeger-api/.env` (mode `600`).
- Pods are sandboxed iframes; see `arena/src/components/pods/OriginalAppPod.tsx`.
