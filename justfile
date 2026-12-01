# Common commands for the monorepo. Run `just` to list them.
# `pkg` is the package folder name under packages/: ove, ui, bio-parsers, file-utils,
# range-utils or sequence-utils (only ove and ui have a demo and e2e tests).

# List available recipes
default:
    @just --list

# Install dependencies
install:
    yarn install --immutable

# ove demo dev server (8805)
[group('dev')]
dev-ove:
    yarn workspace @opencloning/tg-oss-ove start

# ui demo dev server (7614)
[group('dev')]
dev-ui:
    yarn workspace @opencloning/tg-oss-ui start

# Build every package (dependencies first), or one, e.g. just build ove
[group('build')]
build pkg="":
    {{ if pkg == "" { "yarn build" } else { "yarn workspace @opencloning/tg-oss-" + pkg + " build" } }}

# Build the demo app of ove or ui into demo-dist/, e.g. just build-demo ove
[group('build')]
build-demo pkg:
    yarn workspace @opencloning/tg-oss-{{pkg}} build:demo

# Build the UMD bundles of ove and ui, or of one, e.g. just build-umd ui
[group('build')]
build-umd pkg="":
    {{ if pkg == "" { "yarn build:umd" } else { "yarn workspace @opencloning/tg-oss-" + pkg + " build:umd" } }}

# Unit tests (bun), e.g. just test packages/ove or just test -t "pattern"
[group('test')]
test *args:
    bun test {{args}}

# Cypress e2e headless against the demo server, e.g. just e2e ove --spec cypress/e2e/rowView.js
[group('test')]
e2e pkg *args:
    env -u ELECTRON_RUN_AS_NODE yarn workspace @opencloning/tg-oss-{{pkg}} e2e {{args}}

# Cypress e2e for all packages that have them (ove, ui)
[group('test')]
e2e-all:
    env -u ELECTRON_RUN_AS_NODE yarn e2e

# Cypress UI against the demo server, LOCAL MACHINE ONLY (needs a display), e.g. just e2e-open ove
[group('test')]
e2e-open pkg *args:
    #!/usr/bin/env bash
    if [ "${DEVCONTAINER:-}" = true ]; then
        echo "cypress open needs a display: run it from the local machine, not the dev container." >&2
        exit 1
    fi
    yarn workspace @opencloning/tg-oss-{{pkg}} launch-e2e {{args}}

# ESLint on every package, or one, e.g. just lint ove
[group('lint')]
lint pkg="":
    {{ if pkg == "" { "yarn lint" } else { "yarn workspace @opencloning/tg-oss-" + pkg + " lint" } }}
