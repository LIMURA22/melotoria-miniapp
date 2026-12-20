import { h } from "../../lib/dom.js";

export function tag({ label, accent, className = "" }) {
  return h("span", { class: `tag ${accent ? `accent-${accent}` : ""} ${className}`.trim() }, label);
}
