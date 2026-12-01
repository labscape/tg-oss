import { defineConfig } from "vite";
import fs from "node:fs";
import react from "@vitejs/plugin-react";
import viteTsConfigPaths from "vite-tsconfig-paths";
import * as esbuild from "esbuild";
import libCss from "vite-plugin-libcss";
import { camelCase } from "lodash-es";
import { getPort } from "./getPort";
import { viteStaticCopy } from "vite-plugin-static-copy";
import path from "node:path";
import dts from "vite-plugin-dts";
import stripGlobalCss from "./tools/stripGlobalCss";

//vite config for react packages

const justSrc = [
  /\/src\/.*\.js$/,
  /\/src\/.*\.jsx$/,
  /\/src\/.*\.ts$/,
  /\/src\/.*\.tsx$/
];
const sourceJSPattern = [
  ...justSrc,
  /\/demo\/.*\.js$/,
  /\/helperUtils\/.*\.js$/
];
const rollupPlugin = (matchers: RegExp[]) => ({
  name: "js-in-jsx",
  load(id: string) {
    if (matchers.some(matcher => matcher.test(id))) {
      const file = fs.readFileSync(id, { encoding: "utf-8" });
      return esbuild.transformSync(file, { loader: "jsx" }).code;
    }
    return undefined;
  }
});

export default ({ name, dir }: { name: string; dir: string }) =>
  defineConfig(({ command, mode = "production" }) => {
    const isDemo = mode === "demo";
    const isUmd = mode === "umd";
    if (!isDemo) {
      mode = "production";
    }
    const port = getPort(name);
    return {
      ...(command === "build"
        ? {
            define: {
              "process.env.NODE_ENV": JSON.stringify("production")
            }
          }
        : {}),
      cacheDir: `../../node_modules/.vite/${name}`,
      server: {
        // "localhost" can resolve to ::1 only (e.g. in the devcontainer), which the
        // VS Code port forward (on 127.0.0.1) can't reach, so bind to IPv4 explicitly
        host: "127.0.0.1",
        port
      },
      base: "./",
      css: {
        postcss: {
          // Blueprint's reset and typography style html, body and bare elements of the whole
          // page; tg-oss-ui's style.css applies what's needed to its own elements instead
          plugins: [
            stripGlobalCss(/\/@blueprintjs\/core\/lib\/css\/blueprint\.css$/)
          ]
        }
      },
      plugins: [
        // TODO: maybe add this back later after adding performance metrics https://twitter.com/aidenybai/status/1689773623827943424
        // million.vite({
        //   auto: true
        // }),
        dts({
          // Only src: the package tsconfig also includes demo/, cypress/ and the configs
          include: ["src"],
          exclude: [
            "**/*.test.ts",
            "**/*.spec.ts",
            "**/*.test.js",
            "**/*.spec.js"
          ],
          entryRoot: "src",
          tsconfigPath: path.join(dir, "tsconfig.json")
          // skipDiagnostics: true,
        }),
        react({
          jsxRuntime: "automatic"
        }),
        libCss(),
        viteTsConfigPaths({
          root: "../../"
        }),
        ...(command === "build" && !isDemo
          ? [
              // noBundlePlugin({ copy: "**/*.css" }),
              viteStaticCopy({
                targets: [
                  {
                    src: "./src",
                    dest: "."
                  },
                  {
                    src: "./README.md",
                    dest: "."
                  },
                  {
                    src: "../../LICENSE",
                    dest: "."
                  },
                  {
                    src: "./package.json",
                    dest: "."
                  }
                ]
              })
            ]
          : [])
      ],
      esbuild: {
        loader: "jsx",
        include: sourceJSPattern,
        exclude: [],
        keepNames: true,
        minifyIdentifiers: false,
        minifySyntax: false,
        // Escape non-ASCII chars (e.g. Unicode ranges in XML regexes) so the UMD
        // bundle parses identically even if served without a UTF-8 charset header.
        ...(isUmd ? { charset: "ascii" as const } : {})
      },
      optimizeDeps: {
        esbuildOptions: {
          loader: {
            ".js": "jsx",
            ".ts": "tsx"
          }
        }
      },
      build: {
        minify: false,
        target: "es2015",
        outDir: `../../${isDemo ? "demo-dist" : "dist"}/${name}`,
        // tools/scripts/build.mjs empties it (but not for --mode=umd, which adds to it)
        emptyOutDir: false,
        ...(isDemo
          ? {}
          : {
              lib: {
                // Could also be a dictionary or array of multiple entry points.
                entry: "src/index.js",
                name,
                // The packages are "type": "module", so CommonJS needs the .cjs extension
                fileName: format =>
                  format === "cjs" ? "index.cjs" : `index.${format}.js`,
                // Vite 6+ names the CSS after the package (tg-oss-ove.css) by default; keep style.css,
                // which ui's package.json exports and the README / UMD demo point to
                cssFileName: "style",
                formats: isUmd ? ["umd"] : ["es", "cjs"]
                // Change this to the formats you want to support.
                // Don't forgot to update your package.json as well.
              }
            }),
        rollupOptions: {
          plugins: [rollupPlugin(justSrc)],
          output: {
            name: camelCase(name)
          },
          // External packages that should not be bundled into your library.
          external:
            mode === "demo" || isUmd
              ? []
              : [
                  "react",
                  "react-dom",
                  "react/jsx-runtime",
                  "redux",
                  "react-redux",
                  "redux-form",
                  "@blueprintjs/core",
                  "@blueprintjs/select",
                  "@blueprintjs/datetime"
                ]
        }
      },
      resolve: {
        alias: {
          react: path.join(__dirname, "node_modules/react"),
          "@blueprintjs/core": path.join(
            __dirname,
            "node_modules/@blueprintjs/core"
          ),
          "@blueprintjs/datetime": path.join(
            __dirname,
            "node_modules/@blueprintjs/datetime"
          ),
          // "@teselagen/react-table": path.join( "/Users/thomasrich/Sites/react-table"),
          "react-dom": path.join(__dirname, "node_modules/react-dom"),
          "react-redux": path.join(__dirname, "node_modules/react-redux"),
          "redux-form": path.join(__dirname, "node_modules/redux-form"),
          redux: path.join(__dirname, "node_modules/redux")
        }
      }
    };
  });
