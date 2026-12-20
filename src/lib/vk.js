const params = new URLSearchParams(window.location.search);
export const insideVk = params.has("vk_app_id") || params.has("vk_platform");

export function initVk() {
  if (insideVk && window.vkBridge) window.vkBridge.send("VKWebAppInit").catch(() => {});
}

export function openLink(url, event) {
  if (insideVk && window.vkBridge) {
    event?.preventDefault();
    window.vkBridge.send("VKWebAppOpenLink", { url }).catch(() => window.location.assign(url));
  }
}

export async function share({ title, text, url }) {
  if (insideVk && window.vkBridge) {
    await window.vkBridge.send("VKWebAppShare", { link: url });
    return "shared";
  }
  if (navigator.share) {
    await navigator.share({ title, text, url });
    return "shared";
  }
  const vkShare = `https://vk.com/share.php?${new URLSearchParams({ url, title }).toString()}`;
  const opened = window.open(vkShare, "_blank", "width=640,height=560");
  if (opened) opened.opener = null;
  else window.location.assign(vkShare);
  return "opened";
}
