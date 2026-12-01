# Changelog

## [2.0.2](https://github.com/OpenCloning/tg-oss/compare/tg-oss-ove-v2.0.1...tg-oss-ove-v2.0.2) (2026-11-30)


### Bug Fixes

* ship TypeScript types, license and UMD bundle in published packages ([#13](https://github.com/OpenCloning/tg-oss/issues/13)) ([ff1deeb](https://github.com/OpenCloning/tg-oss/commit/ff1deeb18e167c45af1f908620e73b491e45f58d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @opencloning/tg-oss-bio-parsers bumped to 1.0.2
    * @opencloning/tg-oss-file-utils bumped to 1.0.1
    * @opencloning/tg-oss-range-utils bumped to 1.0.1
    * @opencloning/tg-oss-sequence-utils bumped to 1.0.1
    * @opencloning/tg-oss-ui bumped to 1.0.2

## [2.0.1](https://github.com/OpenCloning/tg-oss/compare/tg-oss-ove-v2.0.0...tg-oss-ove-v2.0.1) (2026-11-30)


### Bug Fixes

* fix css leaks + drop bundled fonts ([#11](https://github.com/OpenCloning/tg-oss/issues/11)) ([d5d548c](https://github.com/OpenCloning/tg-oss/commit/d5d548c6f2980724f6d9db49a18d12cd68596a67))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @opencloning/tg-oss-ui bumped to 1.0.1

## [2.0.0](https://github.com/OpenCloning/tg-oss/compare/tg-oss-ove-v1.0.1...tg-oss-ove-v2.0.0) (2026-11-30)


### ⚠ BREAKING CHANGES

* **ove:** reapply React 18 root, ref, and portal updates ([#9](https://github.com/OpenCloning/tg-oss/issues/9))

### Bug Fixes

* **ove:** reapply React 18 root, ref, and portal updates ([#9](https://github.com/OpenCloning/tg-oss/issues/9)) ([fe7d904](https://github.com/OpenCloning/tg-oss/commit/fe7d904457843327c1568174ef2acde292ea99d6))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @opencloning/tg-oss-bio-parsers bumped to 1.0.1

## 1.0.1 (2026-11-30)

- fix: dragging the track name column handle in the alignment view resizes the column correctly, with a minimum width of 50px, and clicking a base still puts the caret next to it ([OpenCloning#260](https://github.com/OpenCloning/OpenCloning/issues/260), [OpenCloning#261](https://github.com/OpenCloning/OpenCloning/issues/261))
- fix: after narrowing the track name column in the alignment view, the sequence is rendered up to the right edge instead of leaving a blank area at some scroll positions
- fix: the "Replace" / insert sequence input opened from the right-click menu keeps focus, so you can type straight away (closing the menu no longer moves focus back to the editor)

## 1.0.0 (2026-11-27)

- BREAKING: package renamed from `@teselagen/ove` to `@opencloning/tg-oss-ove`. This is a fork of [TeselaGen/tg-oss](https://github.com/TeselaGen/tg-oss), which is no longer maintained by its original authors. Update your dependencies and imports, or keep existing imports with an npm alias: `"@teselagen/ove": "npm:@opencloning/tg-oss-ove@^1.0.0"`
- depends on `@opencloning/tg-oss-bio-parsers`, `@opencloning/tg-oss-file-utils`, `@opencloning/tg-oss-range-utils`, `@opencloning/tg-oss-sequence-utils`, `@opencloning/tg-oss-ui` instead of the `@teselagen` versions
- change: replace the unmaintained `shortid` with `nanoid`, so generated ids are now 21 characters long (previously ~7-14) using the same URL-safe alphabet
- fix(deps): update `lodash` to ^4.18.1 (security advisory)

## 0.8.42 (2026-04-16)

- fix: better color parsing for snapgene files

## 0.8.41 (2026-03-27)

- fix: improve filter and navigation functionality in alignment view

## 0.8.40 (2026-03-27)

- feat: Add mismatch visualization to alignment view and support mismatch filtering in search

## 0.8.39 (2026-03-23)

- feat: Pass sequence length to `pareDownAnnotations` for accurate range calculation

## 0.8.38 (2026-02-25)

- fix: format long note as multiple lines in Genbank string

## 0.8.37 (2026-01-23)

- fix: fix protein 'size' filter and support '\_in', '\_nin' and '\_regex' filter

## 0.8.36 (2026-01-28)

- fix: use right font size when calculating the annotation text position
- clean up unused deps

## 0.8.35 (2026-02-04)

- fix: get feature name from /region_name or /product

## 0.8.34 (2026-02-01)

- fix: improve mismatch visibility in alignment view

## 0.8.33 (2026-01-31)

- fix: remove leaking CSS on H5 elements introduced in #198 (fix #257)

## 0.8.32 (2026-01-30)

- fix: support '=' in LOCUS, COMMENT, etc

## 0.8.31 (2026-01-27)

- fix: avoid autoTooltip.js offend non OVE related dom element

## 0.8.30 (2026-01-16)

- fix cutsites and performance issue for multiple Editor

## 0.8.29 (2026-01-08)

- fix: show right caret position when clicking the rightest position of linear view
- support custom function for insert string filtering
- fix annotation lable for non-english characters

## 0.8.28 (2026-01-07)

- fix: improve AASliver text appearance by correcting svg transform

## 0.8.27 (2026-06-10)

- fix: scroll hover jank resulting from withHover redux actions by making hoveredAnnotation track purely thru easyState

## 0.8.26 (2026-01-05)

- republish to fix build_umd

## 0.8.25 (2025-01-05)

- Initialize changelog
