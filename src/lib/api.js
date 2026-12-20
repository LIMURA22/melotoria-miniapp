const config = window.MELOTORIA || {};
const API_URL = (config.apiUrl || "http://localhost:3000/api/v1").replace(/\/$/, "");
export const SITE_URL = (config.siteUrl || "http://localhost:3000").replace(/\/$/, "");

const POST_TYPES = ["article", "track", "video", "collab"];

async function get(path, params = {}) {
  const query = new URLSearchParams(
    Object.entries(params).filter(([, value]) => value !== undefined && value !== null && value !== "")
  ).toString();
  let response;
  try {
    response = await fetch(`${API_URL}${path}${query ? `?${query}` : ""}`, { headers: { Accept: "application/json" } });
  } catch (error) {
    throw new Error("Нет связи с Melotoria. Проверь интернет и попробуй ещё раз.", { cause: error });
  }
  if (!response.ok) {
    throw new Error(response.status === 404 ? "Ничего не нашлось." : "Сервер Melotoria не ответил. Попробуй позже.");
  }
  return response.json();
}

export async function fetchRoots() {
  const { data } = await get("/categories");
  return (data || []).filter((category) => !category.parent_id);
}

export async function fetchPosts({ category, type, page = 1 }) {
  const safeType = POST_TYPES.includes(type) ? type : undefined;
  return get("/posts", { category, type: safeType, page, per_page: 20, sort: "popular" });
}

export async function fetchCollabs({ page = 1 }) {
  return get("/collab_boards", { page, per_page: 20 });
}

export const postSiteUrl = (id) => `${SITE_URL}/posts/${encodeURIComponent(id)}`;
export const collabSiteUrl = (id) => `${SITE_URL}/collab_boards/${encodeURIComponent(id)}`;
