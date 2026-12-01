# Building the Tabulous UMD bundle

Requires Node >= 24 (with Corepack / Yarn 4).

```bash
export OVEVERSION="2.0.2.t1"
yarn install --immutable
rm -rf dist/ove
yarn workspace @opencloning/tg-oss-ove run -T vite build --config vite.config.ts --mode=umd
mv dist/ove/index.umd.js dist/ove-${OVEVERSION}.js
mv dist/ove/style.css dist/ove-${OVEVERSION}.css
```

Copy `dist/ove-${OVEVERSION}.js` and `dist/ove-${OVEVERSION}.css` into
`labscape/static/app_extensions/{js,css}/` and update `labscape/static/ove.html`.
