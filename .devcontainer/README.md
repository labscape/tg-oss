# Dev container

Isolated development environment for tg-oss, based on the OpenCloning dev container: Node 24 with Yarn 4 (via corepack), Bun (builds and unit tests), Cypress and its system libraries (e2e tests), Python 3.12 via uv, [just](https://github.com/casey/just), Claude Code, and a firewall script that only allows the hosts the project needs (currently disabled, see the `exit 0` at the top of `init-firewall.sh`).

```sh
devcontainer up --workspace-folder .
devcontainer exec --workspace-folder . bash
```

Once inside, `check-isolation.sh` should report no failures. The repo's `.git` is mounted read-only, so commit from the host.

## Running things

The root `justfile` has the common commands; run `just` to list them (tab completion works in bash).

```sh
just test                             # unit tests for all packages
just build ove                        # build a package into dist/
just dev-ove                          # ove demo on http://localhost:8805 (just dev-ui: 7614)
just e2e ove                          # Cypress e2e headless, e.g. just e2e ove --spec cypress/e2e/rowView.js
```
