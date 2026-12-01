import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import { defineConfig } from "eslint/config";
import cypress from "eslint-plugin-cypress";
import jsonc from "eslint-plugin-jsonc";
import noOnlyTests from "eslint-plugin-no-only-tests";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig(
  {
    ignores: [
      "**/node_modules/",
      "**/dist/",
      "**/demo-dist/",
      "**/cypress/downloads/",
      "**/cypress/screenshots/"
    ]
  },
  jsonc.configs["flat/base"],
  {
    files: ["**/*.{js,jsx,mjs,ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      react.configs.flat.recommended,
      prettier
    ],
    plugins: { "react-hooks": reactHooks },
    languageOptions: {
      parser: tseslint.parser,
      globals: { ...globals.browser, ...globals.node }
    },
    // "detect" is not compatible with ESLint 10 in eslint-plugin-react 7.37
    settings: { react: { version: "18.3" } },
    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      // Not using PropTypes, nor the classic JSX transform
      "react/prop-types": "off",
      "react/react-in-jsx-scope": "off",
      "react/display-name": "off",
      "react/no-unescaped-entities": "off",
      "react/no-unknown-property": "off",
      // Legacy APIs still used in the codebase
      "react/no-find-dom-node": "off",
      "react/no-deprecated": "off",
      "react/no-children-prop": "off",
      "@typescript-eslint/no-require-imports": "off",
      "@typescript-eslint/no-unused-expressions": [
        "error",
        { allowShortCircuit: true, allowTernary: true }
      ],
      // TODO: these flag ~30 places worth reviewing
      "no-useless-assignment": "off",
      "no-unassigned-vars": "off",
      "no-console": ["warn", { allow: ["warn", "error", "info"] }],
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { ignoreRestSiblings: true, caughtErrors: "none" }
      ]
    }
  },
  {
    files: ["**/cypress/**/*.{js,jsx,ts,tsx}"],
    extends: [cypress.configs.recommended],
    plugins: { "no-only-tests": noOnlyTests },
    rules: {
      "cypress/unsafe-to-chain-command": "off",
      "no-only-tests/no-only-tests": ["warn", { fix: true }]
    }
  },
  {
    files: ["**/*.{spec,test}.{js,jsx,ts,tsx}"],
    languageOptions: { globals: globals.jest },
    rules: {
      // chai-style assertions (expect(x).to.be.true)
      "@typescript-eslint/no-unused-expressions": "off"
    }
  }
);
