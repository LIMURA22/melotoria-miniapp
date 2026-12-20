const PATHS = {
  heart: { fill: true, d: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" },
  cross: { fill: false, d: "M6 6l12 12M18 6L6 18" },
  flip: { fill: false, d: "M20 12a8 8 0 1 1-2.34-5.66M20 4v5h-5" }
};

export function icon(name) {
  const { fill, d } = PATHS[name];
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("class", "icon");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", d);
  if (fill) path.setAttribute("fill", "currentColor");
  else Object.entries({ fill: "none", stroke: "currentColor", "stroke-width": "2.2", "stroke-linecap": "round", "stroke-linejoin": "round" })
    .forEach(([key, value]) => path.setAttribute(key, value));
  svg.append(path);
  return svg;
}
