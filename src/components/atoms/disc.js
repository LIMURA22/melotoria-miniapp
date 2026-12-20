import { h } from "../../lib/dom.js";

export function disc({ size = "md", accent } = {}) {
  return h("span", { class: `disc disc--${size} ${accent ? `accent-${accent}` : ""}`.trim(), "aria-hidden": "true" });
}
