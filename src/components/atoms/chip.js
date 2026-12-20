import { h } from "../../lib/dom.js";

export function chip({ label, active = false, accent, onClick }) {
  const className = ["chip", active && "is-on", accent && `accent-${accent}`].filter(Boolean).join(" ");
  return h("button", { class: className, type: "button", "aria-pressed": String(active), onclick: onClick }, label);
}
