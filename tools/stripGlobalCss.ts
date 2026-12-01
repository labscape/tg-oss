// PostCSS plugin that removes the page-level rules from third-party CSS we can't edit.
//
// Blueprint's blueprint.css (every version up to 6) styles the whole page: html and * (box-sizing),
// body (font, colour), and bare p, small, strong, a, :focus, ::selection and form. Shipped as they
// are, they restyle every page that uses tg-oss-ui or OVE. This plugin deletes those selectors from
// the matching files; tg-oss-ui's style.css puts the styles it needs back on its own elements only.
//
// A selector is page-level if it has no class, id or attribute (outside parentheses) and isn't
// :root. Selectors like ".bp3-dark a" or "body.bp3-overlay-open" are kept: they only apply where
// Blueprint has put a class.

import type { AtRule, Plugin, Rule } from "postcss";

export function isPageLevelSelector(selector: string): boolean {
  const sel = selector.trim();
  if (sel === ":root") return false;
  let depth = 0;
  for (const c of sel) {
    if (c === "(") depth++;
    else if (c === ")") depth--;
    else if (depth === 0 && (c === "." || c === "#" || c === "[")) return false;
  }
  return true;
}

function isInsideKeyframes(rule: Rule): boolean {
  for (let p = rule.parent; p && p.type !== "root"; p = p.parent) {
    if (p.type === "atrule" && /keyframes$/i.test((p as AtRule).name)) {
      return true;
    }
  }
  return false;
}

export default function stripGlobalCss(files: RegExp): Plugin {
  return {
    postcssPlugin: "strip-global-css",
    Once(root) {
      const file = root.source?.input.file;
      if (!file || !files.test(file)) return;
      root.walkRules(rule => {
        if (isInsideKeyframes(rule)) return;
        const kept = rule.selectors.filter(s => !isPageLevelSelector(s));
        if (kept.length === 0) rule.remove();
        else if (kept.length !== rule.selectors.length) rule.selectors = kept;
      });
    }
  };
}
