import { h } from "../../lib/dom.js";
import { fetchRoots } from "../../lib/api.js";
import { button } from "../atoms/button.js";
import { chip } from "../atoms/chip.js";
import { eyebrow } from "../atoms/eyebrow.js";
import { playedWord } from "../atoms/played-word.js";
import { ACCENTS } from "../../lib/dom.js";

const MODES = [
  { value: "posts", label: "Знания и треки", accent: "purple" },
  { value: "collabs", label: "Ищу своих: коллабы", accent: "orange" }
];
const FORMATS = [
  { value: "", label: "Всё" },
  { value: "article", label: "Статьи", accent: "purple" },
  { value: "video", label: "Видео-уроки", accent: "orange" },
  { value: "track", label: "Треки на фидбек", accent: "pink" }
];

function chipGroup(options, current, onPick) {
  const group = h("div", { class: "chips" });
  const draw = (value) => group.replaceChildren(...options.map((option) =>
    chip({ label: option.label, accent: option.accent, active: option.value === value,
      onClick: () => { onPick(option.value); draw(option.value); } })));
  draw(current);
  return group;
}

export function renderSetup(root, { state, setState, go }) {
  const shelves = h("div", { class: "chips" }, h("span", { class: "muted", text: "Загружаю разделы…" }));
  const postFilters = h("div", { class: "setup__filters", hidden: state.mode === "collabs" },
    h("p", { class: "mono label", text: "Раздел" }), shelves,
    h("p", { class: "mono label", text: "Формат" }),
    chipGroup(FORMATS, state.type, (type) => setState({ type })));

  root.replaceChildren(
    eyebrow("Мини-приложение Melotoria"),
    h("h1", { class: "display" }, "Что поищем ", playedWord("сегодня"), "?"),
    h("p", { class: "lead", text: "Перебирай посты как пластинки в музыкальном магазине: нравится — добавь в подборку, нет — откинь." }),
    h("p", { class: "mono label", text: "Что ищем" }),
    chipGroup(MODES, state.mode, (mode) => { setState({ mode }); postFilters.hidden = mode === "collabs"; }),
    postFilters,
    button({ label: "Перебирать пластинки ↗", size: "big", onClick: () => go("browse") }));

  fetchRoots()
    .then((roots) => {
      const options = [{ value: "", label: "Все разделы" },
        ...roots.map((root, index) => ({ value: root.slug || String(root.id), label: root.name, accent: ACCENTS[index % ACCENTS.length] }))];
      shelves.replaceWith(chipGroup(options, state.category, (category) => setState({ category })));
    })
    .catch((error) => { shelves.replaceChildren(h("span", { class: "muted", text: error.message })); });
}
