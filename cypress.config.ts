import { execSync } from "node:child_process";
import { globSync } from "node:fs";
import { defineConfig } from "cypress";
import { getPort } from "./getPort";

export default ({ name = "pass_the_package_name_here" }) =>
  defineConfig({
    viewportHeight: 800,
    viewportWidth: 1280,
    video: false,
    pageLoadTimeout: 40000,
    e2e: {
      retries: {
        runMode: 3,
        openMode: 0
      },
      setupNodeEvents(on, config) {
        on("task", {
          // Builds the package's UMD bundle into dist/<package> (used by ove's umdDemo spec)
          buildUmd() {
            execSync("yarn build:umd", {
              cwd: config.projectRoot,
              stdio: "inherit"
            });
            return null;
          }
        });

        // CI splits the specs across jobs: with SPLIT=<number of jobs> and SPLIT_GROUP=<1..SPLIT>,
        // this job runs every SPLIT-th spec (in sorted order), starting at the SPLIT_GROUP-th one.
        const split = Number(process.env["SPLIT"]);
        if (!split) return config;
        const group = Number(process.env["SPLIT_GROUP"]);
        if (!Number.isInteger(group) || group < 1 || group > split) {
          throw new Error(
            `SPLIT_GROUP must be an integer from 1 to ${split}, got "${process.env["SPLIT_GROUP"]}"`
          );
        }
        const specs = globSync(config.specPattern as string, {
          cwd: config.projectRoot
        }).sort();
        config.specPattern = specs.filter((_, i) => i % split === group - 1);
        console.info(
          `Split ${group}/${split}: running ${config.specPattern.length} of ${specs.length} specs`
        );
        return config;
      },
      supportFile: "cypress/support/index.js",
      baseUrl: `http://127.0.0.1:${getPort(name)}`,
      specPattern: "cypress/e2e/**/*.{js,jsx,ts,tsx}"
    }

    // "component": {
    //   "devServer": {
    //     "framework": "react",
    //     "bundler": "webpack"
    //   }
    // }
  });
