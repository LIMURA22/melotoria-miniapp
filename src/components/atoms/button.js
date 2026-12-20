import { h } from "../../lib/dom.js";

export function button({ label, onClick, variant = "primary", size, href, attrs = {} }) {
  const className = ["btn", `btn--${variant}`, size && `btn--${size}`].filter(Boolean).join(" ");
  return href
    ? h("a", { class: className, href, target: "_blank", rel: "noopener", onclick: onClick, ...attrs }, label)
    : h("button", { class: className, type: "button", onclick: onClick, ...attrs }, label);
}

export function roundButton({ label, icon, text, onClick, variant }) {
  return h("button", { class: `round round--${variant}`, type: "button", "aria-label": label, onclick: onClick }, icon, text && h("span", { text }));
}
