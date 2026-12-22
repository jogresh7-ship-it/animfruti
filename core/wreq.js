export async function wreqFetch(url, options = {}) {
  const { session, browser, os, warm = [], headers = {}, ...request } = options;
  const jar = new Map();
  const send = async (target, init) => {
    const merged = new Headers(init.headers);
    if (!merged.has("User-Agent")) merged.set("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36");
    if (jar.size) merged.set("Cookie", [...jar].map(([k, v]) => `${k}=${v}`).join("; "));
    const response = await fetch(target, { ...init, headers: merged });
    for (const cookie of response.headers.getSetCookie?.() ?? []) {
      const [pair] = cookie.split(";");
      const at = pair.indexOf("=");
      if (at > 0) jar.set(pair.slice(0, at).trim(), pair.slice(at + 1));
    }
    return response;
  };
  for (const item of warm) await send(item.url, { method: item.method ?? "GET", headers: item.headers, body: item.body });
  return send(url, { ...request, headers });
}
