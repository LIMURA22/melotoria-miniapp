import { h, plural } from "../../lib/dom.js";
import { openLink } from "../../lib/vk.js";
import { button } from "../atoms/button.js";
import { disc } from "../atoms/disc.js";
import { tag } from "../atoms/tag.js";

export function sleeve(item) {
  const stats = item.stats
    ? h("p", { class: "mono muted", text: `♥ ${item.stats.likes} · ${plural(item.stats.views, "просмотр", "просмотра", "просмотров")}` })
    : null;

  const card = h("article", { class: `sleeve accent-${item.accent}`, tabindex: "0", "aria-label": item.title },
    disc({ size: "lg", accent: item.accent }),
    h("div", { class: "sleeve__card" },
      h("div", { class: "sleeve__front" },
        h("figure", { class: "sleeve__cover duo" }, h("img", { src: item.cover, alt: "", draggable: "false", decoding: "async" })),
        h("div", { class: "sleeve__info" },
          h("p", { class: "mono sleeve__label", text: item.label }),
          h("h2", { class: "sleeve__title", text: item.title }),
          stats)),
      h("div", { class: "sleeve__back" },
        h("p", { class: "mono sleeve__label", text: "Обратная сторона" }),
        h("span", { class: "sleeve__spark", "aria-hidden": "true" }),
        h("p", { class: "sleeve__text", text: item.text || "Описания нет — открой и посмотри сам." }),
        button({ label: "Открыть на Melotoria ↗", href: item.url, onClick: (event) => openLink(item.url, event) }))),
    tag({ label: "Добавить", accent: "pink", className: "sleeve__hint sleeve__hint--keep" }),
    tag({ label: "Откинуть", className: "sleeve__hint sleeve__hint--skip" }));

  const face = card.querySelector(".sleeve__card");
  let turning = false;
  card.addEventListener("sleeve:flip", async () => {
    if (turning) return;
    turning = true;
    try {
      await face.animate([{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }], { duration: 160, easing: "ease-in" }).finished;
      card.classList.toggle("is-flipped");
      await face.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 200, easing: "ease-out" }).finished;
    } catch {
          } finally {
      turning = false;
    }
  });
  return card;
}
