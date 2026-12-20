import { h } from "../../lib/dom.js";
import { openLink } from "../../lib/vk.js";
import { disc } from "../atoms/disc.js";

export function shelfItem(item, { onRemove }) {
  return h("li", { class: `shelf-item accent-${item.accent || "purple"}` },
    disc({ size: "sm", accent: item.accent }),
    h("a", { class: "shelf-item__open", href: item.url, target: "_blank", rel: "noopener", onclick: (event) => openLink(item.url, event) },
      h("span", { class: "mono muted", text: item.label }),
      h("span", { class: "shelf-item__title", text: item.title })),
    h("button", { class: "shelf-item__remove", type: "button", "aria-label": "Убрать из подборки", onclick: onRemove }, "✕"));
}
