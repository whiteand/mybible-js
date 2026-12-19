# Contributing

## Getting started

```bash
npm ci
npm run typecheck
npm run test
npm run lint:fmt
npm run lint:oxlint
```

Day-to-day: change code under `src/`, keep tests next to the files they cover (`*.test.ts`), then run typecheck, tests, `npm run lint:fmt`, and `npm run lint:oxlint`. Format with `npm run fmt`. Build with `npm run build` when you need `dist/`.

## Deploy

Bump the version in `package.json`, commit, then push a `v*` tag. CI runs `prepublish` (typecheck, test, build) and publishes to npm:

```bash
git tag v0.0.9
git push origin v0.0.9
```
