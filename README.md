# React Redux shopping cart

Manage a product catalog and adjust basket quantities with React 19, React Redux 9, Redux 5 and Vite 8.

## Run locally

Use Node.js 24.15 or newer in the 24.x series. If you use nvm, run `nvm install` in the repository to select the version from `.nvmrc`.

```sh
npm ci
npm start
```

Open [the shop](http://localhost:3100). The default launcher starts the frontend and a local JSON Server API on port 3200. The catalog resets on each start. Add an item, verify the basket count and remove it to return to zero.

## Optional MySQL backend

Use an existing database with the product schema expected by `tools/apiExpressServer.js`. Supply `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` and `DB_PASSWORD` in the server environment. Keep credentials out of the frontend and Git.

1. Run `npm run server` for Express on port 3300.
2. In another terminal run `VITE_API_URL=http://localhost:3300 npm run start:dev`.
3. Set the same public API URL when building for that backend.

## Verify and build

Run `npm test` for regression tests and `npm run build` for the production files in `build/`.

## npm cache settings

If npm reports an unknown `cache-dir` environment option, remove `npm_config_cache_dir` or `NPM_CONFIG_CACHE_DIR` from the shell or CI job that starts npm. Use `npm_config_cache` for a custom cache location. Check the effective directory with `npm config get cache`.
