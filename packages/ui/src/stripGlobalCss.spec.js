import postcss from "postcss";
import fs from "node:fs";
import { createRequire } from "node:module";
import stripGlobalCss, {
  isPageLevelSelector
} from "../../../tools/stripGlobalCss";

const FILE = "/x/node_modules/@blueprintjs/core/lib/css/blueprint.css";
const strip = (css, from = FILE) =>
  postcss([stripGlobalCss(/\/@blueprintjs\/core\/lib\/css\/blueprint\.css$/)])
    .process(css, { from })
    .css.replace(/\s+/g, " ")
    .trim();

describe("isPageLevelSelector", () => {
  it("is true for html, body, * and bare elements", () => {
    for (const sel of [
      "html",
      "body",
      "*",
      "*::before",
      "p",
      "a:hover",
      "a code",
      ":focus",
      "::selection",
      "button:not(:disabled):active"
    ]) {
      expect(isPageLevelSelector(sel)).toBe(true);
    }
  });
  it("is false with a class, id or attribute, and for :root", () => {
    for (const sel of [
      ".bp3-button",
      "a .bp3-icon",
      ".bp3-dark a",
      "body.bp3-overlay-open",
      "body:not(.drag-active) .tg-header",
      "#demo",
      "[data-tippy-root]",
      ":root"
    ]) {
      expect(isPageLevelSelector(sel)).toBe(false);
    }
  });
});

describe("stripGlobalCss", () => {
  it("removes page-level rules and selectors, keeps the rest", () => {
    expect(
      strip(
        "html { a: 1 } p, .bp3-text { b: 2 } .bp3-dark a { c: 3 } @media print { body { d: 4 } }"
      )
    ).toBe(".bp3-text { b: 2 } .bp3-dark a { c: 3 } @media print { }");
  });
  it("leaves keyframes alone", () => {
    expect(strip("@keyframes k { from { a: 1 } to { a: 2 } }")).toBe(
      "@keyframes k { from { a: 1 } to { a: 2 } }"
    );
  });
  it("only touches the matching files", () => {
    expect(strip("p { a: 1 }", "/x/src/style.css")).toBe("p { a: 1 }");
  });
  it("leaves no page-level rules in Blueprint's blueprint.css", () => {
    const file = createRequire(import.meta.url).resolve(
      "@blueprintjs/core/lib/css/blueprint.css"
    );
    const out = postcss([stripGlobalCss(/blueprint\.css$/)]).process(
      fs.readFileSync(file, "utf8"),
      { from: file }
    );
    const pageLevel = [];
    out.root.walkRules(rule => {
      if (rule.parent?.type === "atrule" && /keyframes/.test(rule.parent.name))
        return;
      pageLevel.push(...rule.selectors.filter(isPageLevelSelector));
    });
    expect(pageLevel).toEqual([]);
  });
});
