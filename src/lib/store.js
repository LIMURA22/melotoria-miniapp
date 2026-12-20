import { insideVk } from "./vk.js";
const KEY = "melotoria-shelf";
const LIMIT = 100;

const readLocal = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

let shelf = readLocal();
const listeners = new Set();

const persist = (next) => {
  shelf = next;
  const json = JSON.stringify(shelf);
  try { localStorage.setItem(KEY, json); } catch {  }
  insideVk && window.vkBridge?.send("VKWebAppStorageSet", { key: KEY, value: json.slice(0, 4096) }).catch(() => {});
  listeners.forEach((fn) => fn(shelf));
};

export const getShelf = () => shelf;
export const onShelfChange = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
export const inShelf = (kind, id) => shelf.some((item) => item.kind === kind && item.id === id);

export const addToShelf = (item) => {
  if (inShelf(item.kind, item.id)) return;
  const entry = { kind: item.kind, id: item.id, title: item.title, label: item.label, accent: item.accent, url: item.url };
  persist([entry, ...shelf].slice(0, LIMIT));
};

export const removeFromShelf = (kind, id) => persist(shelf.filter((item) => !(item.kind === kind && item.id === id)));

export async function syncFromVk() {
  if (!insideVk || !window.vkBridge || shelf.length) return;
  try {
    const { keys } = await window.vkBridge.send("VKWebAppStorageGet", { keys: [KEY] });
    const parsed = JSON.parse(keys?.[0]?.value || "[]");
    if (Array.isArray(parsed) && parsed.length) persist(parsed);
  } catch {  }
}
