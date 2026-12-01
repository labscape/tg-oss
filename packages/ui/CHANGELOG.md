# Changelog

## [1.0.2](https://github.com/OpenCloning/tg-oss/compare/tg-oss-ui-v1.0.1...tg-oss-ui-v1.0.2) (2026-11-30)


### Bug Fixes

* ship TypeScript types, license and UMD bundle in published packages ([#13](https://github.com/OpenCloning/tg-oss/issues/13)) ([ff1deeb](https://github.com/OpenCloning/tg-oss/commit/ff1deeb18e167c45af1f908620e73b491e45f58d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @opencloning/tg-oss-file-utils bumped to 1.0.1

## [1.0.1](https://github.com/OpenCloning/tg-oss/compare/tg-oss-ui-v1.0.0...tg-oss-ui-v1.0.1) (2026-11-30)


### Bug Fixes

* fix css leaks + drop bundled fonts ([#11](https://github.com/OpenCloning/tg-oss/issues/11)) ([d5d548c](https://github.com/OpenCloning/tg-oss/commit/d5d548c6f2980724f6d9db49a18d12cd68596a67))

## 1.0.0 (2026-11-27)

- BREAKING: package renamed from `@teselagen/ui` to `@opencloning/tg-oss-ui`. This is a fork of [TeselaGen/tg-oss](https://github.com/TeselaGen/tg-oss), which is no longer maintained by its original authors. Update your dependencies and imports, or keep existing imports with an npm alias: `"@teselagen/ui": "npm:@opencloning/tg-oss-ui@^1.0.0"`
- depends on `@opencloning/tg-oss-file-utils` instead of the `@teselagen` versions
- fix(deps): update `nanoid` to ^5.1.16 (security advisory)

## 0.10.24 (2026-05-22)

- feat: DataTable copy now also writes `text/html` to the clipboard, so pasting into rich-text editors (ELN, Google Docs, Notion) keeps the table structure

## 0.10.23 (2026-05-05)

- fix: add data-test-value to select to help w testing
- fix: remove Loading component completely from table when loading is false

## 0.10.22 (2026-04-29)

- feat: added tag input class name support to TgSelectMulti

## 0.10.21 (2026-04-27)

- fix: add option to disable upload example links for tests

## 0.10.20 (2026-01-23)

- fix protein 'size' filter and support '\_in', '\_nin' and '\_regex' filter

## 0.10.19 (2026-01-27)

- fix: avoid autoTooltip.js offend non OVE related dom element

## 0.10.18 (2026-01-05)

- fix cutsites and performance issue for multiple Editor

## 0.10.17 (2026-01-05)

- republish to fix build_umd

## 0.10.16 (2025-01-05)

- Initialize changelog
