// Demo-only: lets you preview OVE's sequence/label text in each font of the
// .ve-monospace-font stack. Injects a <style> that overrides the library CSS.

const STYLE_ID = "ove-demo-monospace-font-override";
export const DEFAULT_MONOSPACE_FONT = "default";

const fonts = [
  "Menlo",
  "Monaco",
  "Consolas",
  "DejaVu Sans Mono",
  "Liberation Mono",
  "Courier New"
];

// A font is installed if text drawn with it differs in width from the fallback alone.
function isFontInstalled(font) {
  const ctx = document.createElement("canvas").getContext("2d");
  const sample = "ACGTNacgtn0123456789";
  return ["serif", "sans-serif"].some(fallback => {
    ctx.font = `20px ${fallback}`;
    const fallbackWidth = ctx.measureText(sample).width;
    ctx.font = `20px "${font}", ${fallback}`;
    return ctx.measureText(sample).width !== fallbackWidth;
  });
}

let options;
export function getMonospaceFontOptions() {
  if (!options) {
    options = [
      { label: "Default (font stack)", value: DEFAULT_MONOSPACE_FONT },
      ...fonts.map(font => ({
        label: isFontInstalled(font) ? font : `${font} (not installed)`,
        value: font
      })),
      { label: "Browser monospace", value: "monospace" }
    ];
  }
  return options;
}

export function applyMonospaceFont(font) {
  let style = document.getElementById(STYLE_ID);
  // the value can come from the URL: only accept the fonts on offer, as it goes into CSS
  if (!fonts.includes(font) && font !== "monospace") {
    style?.remove();
    return;
  }
  if (!style) {
    style = document.createElement("style");
    style.id = STYLE_ID;
    document.head.appendChild(style);
  }
  const family = font === "monospace" ? "monospace" : `"${font}", monospace`;
  style.textContent = `.ve-monospace-font { font-family: ${family} !important; }`;
}
