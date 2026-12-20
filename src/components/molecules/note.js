import { h } from "../../lib/dom.js";

export function note({ title, text, actions = [] }) {
  return h("div", { class: "note" },
    h("p", { class: "note__title", text: title }),
    text && h("p", { class: "muted", text }),
    actions.length > 0 && h("div", { class: "chips chips--center" }, actions));
}
