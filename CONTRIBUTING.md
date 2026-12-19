# Contributing

## Getting started

```bash
npm ci
npm run typecheck
npm run test
npm run lint:fmt
```

Day-to-day: change code under `src/`, keep tests next to the files they cover (`*.test.ts`), then run typecheck, tests, and `npm run lint:fmt`. Format with `npm run fmt`. Build with `npm run build` when you need `dist/`.

## Deploy

Bump the version in `package.json`, commit, then push a `v*` tag. CI runs `prepublish` (typecheck, test, build) and publishes to npm:

```bash
git tag v0.0.9
git push origin v0.0.9
```
