import { renderSetup } from "./components/organisms/setup.js";
import { renderBrowse } from "./components/organisms/browse.js";
import { renderShelf } from "./components/organisms/shelf.js";
import { getShelf, onShelfChange, syncFromVk } from "./lib/store.js";
import { initVk } from "./lib/vk.js";

const root = document.getElementById("app");
let state = { mode: "posts", category: "", type: "" };
const setState = (patch) => { state = { ...state, ...patch }; };
const screens = { setup: renderSetup, browse: renderBrowse, shelf: renderShelf };

function go(name) {
  const render = screens[name] || renderSetup;
  document.body.dataset.screen = name;
  window.scrollTo(0, 0);
  render(root, { state, setState, go });
}

const counter = document.querySelector("[data-shelf-count]");
const updateCount = (shelf) => { counter.textContent = shelf.length; };
onShelfChange(updateCount);
updateCount(getShelf());

document.querySelector("[data-go=shelf]").addEventListener("click", () => go("shelf"));
document.querySelector(".bar__home").addEventListener("click", () => go("setup"));

window.addEventListener("load", () => { initVk(); syncFromVk(); });

go("setup");
