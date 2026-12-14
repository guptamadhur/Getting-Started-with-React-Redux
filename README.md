# React Redux shopping cart

Use Node.js 24 and run `npm ci` followed by `npm start`.
Run `npm test` for regression checks and `npm run build` for a production build in `build/`.

The app runs on port 3100. Starting it resets the JSON Server product catalog on port 3200.

For the optional MySQL backend, set `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` and `DB_PASSWORD` in the server environment and run `npm run server`. Start the frontend separately with `VITE_API_URL=http://localhost:3300 npm run start:dev`. Supply the same URL when building for that backend.
