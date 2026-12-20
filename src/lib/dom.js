export function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  Object.entries(props).forEach(([key, value]) => {
    if (value === undefined || value === null || value === false) return;
    if (key === "class") el.className = value;
    else if (key === "text") el.textContent = value;
    else if (key.startsWith("on")) el.addEventListener(key.slice(2).toLowerCase(), value);
    else el.setAttribute(key, value === true ? "" : value);
  });
  children.flat(Infinity).forEach((child) => {
    if (child === null || child === undefined || child === false) return;
    el.append(child instanceof Node ? child : document.createTextNode(String(child)));
  });
  return el;
}

export const plural = (n, one, few, many) => {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n} ${one}`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} ${few}`;
  return `${n} ${many}`;
};

export const ACCENTS = ["orange", "pink", "purple"];
export const TYPE_UI = {
  article: { label: "Статья", accent: "purple" },
  track: { label: "Трек на фидбек", accent: "pink" },
  video: { label: "Видео-урок", accent: "orange" },
  collab: { label: "Коллаборация", accent: "orange" }
};

const PHOTOS = ["records-crate", "vinyl", "guitarist", "singer-smoke", "crowd-lights"];
export const fallbackPhoto = (id) => `img/${PHOTOS[Math.abs(Number(id) || 0) % PHOTOS.length]}.jpg`;
