# ui

## Running unit tests

Run `bun test` from the root of the repo to execute all unit tests.

## Running end-to-end tests locally

Run `yarn workspace @opencloning/tg-oss-ui launch-e2e` to launch the Cypress test runner locally

## Installation (react)

```
yarn add @opencloning/tg-oss-ui react react-dom
```

## Styles

The package's CSS doesn't style the page it's used in: Blueprint's rules for `html`, `body` and bare
elements (font, `box-sizing`, `p`, `a`, headings...) are removed at build time, and applied only to
Blueprint's dialogs, overlays, popovers and menus, tooltips, and elements with the
`tg-base-styles` class. OVE's components add that class themselves. If you render tg-oss-ui
components inline, add `tg-base-styles` to the element that contains them:

```jsx
<div className="tg-base-styles">
  <DataTable {...props} />
</div>
```

The CSS uses native CSS nesting, so it needs a browser from 2023 or later (Chrome and Edge 112,
Firefox 117, Safari 16.5).

## Running locally

```
yarn workspace @opencloning/tg-oss-ui start
```
