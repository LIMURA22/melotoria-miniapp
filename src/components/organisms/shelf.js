import { h, plural } from "../../lib/dom.js";
import { getShelf, removeFromShelf } from "../../lib/store.js";
import { share } from "../../lib/vk.js";
import { SITE_URL } from "../../lib/api.js";
import { button } from "../atoms/button.js";
import { eyebrow } from "../atoms/eyebrow.js";
import { note } from "../molecules/note.js";
import { shelfItem } from "../molecules/shelf-item.js";

const shareText = (items) => ["Моя подборка на Melotoria:", ...items.slice(0, 10).map((item) => `— ${item.title}: ${item.url}`)].join("\n");

export function renderShelf(root, { go }) {
  const items = getShelf();
  const status = h("p", { class: "mono muted shelf__status", role: "status" });

  if (items.length === 0) {
    root.replaceChildren(eyebrow("Моя подборка"), h("h1", { class: "display", text: "Пока пусто" }),
      note({ title: "Ещё ничего не добавлено", text: "Перебирай пластинки и добавляй то, что хочется прочитать или послушать.",
        actions: [button({ label: "Перебирать пластинки", onClick: () => go("browse") })] }));
    return;
  }

  const onShare = async () => {
    try {
      const result = await share({ title: "Моя подборка на Melotoria", text: shareText(items), url: SITE_URL });
      status.textContent = result === "opened" ? "Открыла окно «Поделиться» ВКонтакте" : "Готово, подборка отправлена";
    } catch (error) {
      if (error?.name !== "AbortError") status.textContent = "Не получилось поделиться. Попробуй ещё раз.";
    }
  };

  root.replaceChildren(
    eyebrow("Моя подборка"),
    h("h1", { class: "display", text: plural(items.length, "пластинка", "пластинки", "пластинок") }),
    h("ul", { class: "shelf__list" }, items.map((item) => shelfItem(item, {
      onRemove: () => { removeFromShelf(item.kind, item.id); renderShelf(root, { go }); }
    }))),
    h("div", { class: "shelf__actions" },
      button({ label: "Перебирать дальше", onClick: () => go("browse") }),
      button({ label: "Поделиться подборкой", variant: "ghost", onClick: onShare })),
    status);
}
