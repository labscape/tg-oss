# OVE Vite demo

Minimal example of using the [`@opencloning/tg-oss-ove`](https://www.npmjs.com/package/@opencloning/tg-oss-ove) `<Editor/>` in a React app built with [Vite](https://vite.dev).

```sh
npm install   # or yarn / pnpm
npm start     # dev server
npm run build # production build in dist/
```

The relevant files are:

- [`src/store.js`](src/store.js): the redux store. The editor needs the `VectorEditor` reducer, `redux-form`'s `form` reducer, `tg_modalState` from `@opencloning/tg-oss-ui`, and the `redux-thunk` and `vectorEditorMiddleware` middlewares.
- [`src/index.jsx`](src/index.jsx): wraps the app in the redux `<Provider>`.
- [`src/App.jsx`](src/App.jsx): renders the `<Editor/>`, loads a sequence into it with `updateEditor`, and imports `@opencloning/tg-oss-ove/style.css`.
