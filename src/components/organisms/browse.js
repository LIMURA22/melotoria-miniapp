import { h, TYPE_UI, fallbackPhoto } from "../../lib/dom.js";
import { fetchPosts, fetchCollabs, postSiteUrl, collabSiteUrl } from "../../lib/api.js";
import { getShelf, addToShelf } from "../../lib/store.js";
import { makeSwipeable } from "../../lib/swipe.js";
import { button, roundButton } from "../atoms/button.js";
import { icon } from "../atoms/icon.js";
import { sleeve } from "../molecules/sleeve.js";
import { note } from "../molecules/note.js";

const fromPost = (post) => {
  const ui = TYPE_UI[post.post_type] || TYPE_UI.article;
  return {
    kind: "post", id: post.id, title: post.title, text: post.excerpt, accent: ui.accent,
    label: [ui.label, post.category?.name].filter(Boolean).join(" · "),
    cover: post.cover_url || fallbackPhoto(post.id), url: postSiteUrl(post.id),
    stats: { likes: post.counters?.likes ?? 0, views: post.counters?.views ?? 0 }
  };
};
const fromCollab = (board) => ({
  kind: "collab", id: board.id, title: board.title, accent: "orange",
  label: ["Коллаборация", board.genre, board.city].filter(Boolean).join(" · "),
  text: [board.looking_for && `Ищут: ${board.looking_for}.`, board.description].filter(Boolean).join(" "),
  cover: fallbackPhoto(board.id), url: collabSiteUrl(board.id), stats: null
});

export function renderBrowse(root, { state, go }) {
  const queue = [];
  let page = 1;
  let totalPages = 1;
  let seen = 0;

  const counter = h("p", { class: "mono muted browse__count" });
  const stage = h("div", { class: "stage" }, h("p", { class: "muted loading", text: "Достаю пластинки…" }));
  const controls = h("div", { class: "browse__controls", hidden: true });
  root.replaceChildren(counter, stage, controls);

  const updateCounter = () => {
    counter.textContent = `Пластинка ${String(seen + 1).padStart(2, "0")} · в подборке ${getShelf().length}`;
  };

  async function load() {
    const response = state.mode === "collabs"
      ? await fetchCollabs({ page })
      : await fetchPosts({ category: state.category, type: state.type, page });
    totalPages = response.meta?.total_pages || 1;
    const items = (response.data || []).map(state.mode === "collabs" ? fromCollab : fromPost);
    queue.push(...items.filter((item) => !getShelf().some((saved) => saved.kind === item.kind && saved.id === item.id)));
  }

  async function next() {
    if (queue.length < 2 && page < totalPages) { page += 1; await load().catch(() => {}); }
    const item = queue.shift();
    if (!item) {
      controls.hidden = true;
      stage.replaceChildren(note({ title: "Полка закончилась", text: "Ты перебрала всё на этой полке.",
        actions: [button({ label: "Моя подборка", onClick: () => go("shelf") }),
          button({ label: "Другая полка", variant: "ghost", onClick: () => go("setup") })] }));
      return;
    }
    updateCounter();
    const card = sleeve(item);
    stage.replaceChildren(card);
    const swipe = makeSwipeable(card, {
      onKeep: () => { addToShelf(item); seen += 1; next(); },
      onSkip: () => { seen += 1; next(); },
      onFlip: () => card.dispatchEvent(new CustomEvent("sleeve:flip"))
    });
    controls.hidden = false;
    controls.replaceChildren(
      roundButton({ label: "Откинуть", icon: icon("cross"), text: "Откинуть", variant: "skip", onClick: swipe.skip }),
      roundButton({ label: "Перевернуть", icon: icon("flip"), variant: "flip", onClick: () => card.dispatchEvent(new CustomEvent("sleeve:flip")) }),
      roundButton({ label: "Добавить", icon: icon("heart"), text: "Добавить", variant: "keep", onClick: swipe.keep }));
  }

  load()
    .then(next)
    .catch((error) => {
      stage.replaceChildren(note({ title: "Не получилось", text: error.message,
        actions: [button({ label: "Ещё раз", onClick: () => renderBrowse(root, { state, go }) })] }));
    });
}
