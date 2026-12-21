// Calls to the Node.js API (a Netlify Function in production, server/index.mjs locally).
async function call(path, body) {
  const res = await fetch(`/api/${path}`, body ? {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body)
  } : undefined);
  if (!res.ok) throw new Error(`API ${path} answered ${res.status}`);
  return res.json();
}

export const api = {
  topics: () => call("topics"),
  guide: () => call("guide"),
  quiz: id => call(`quiz/${id}`),
  check: (id, index, choice) => call(`quiz/${id}/check`, { index, choice }),
  score: (id, answers) => call(`quiz/${id}/score`, { answers }),
  search: q => call(`search?q=${encodeURIComponent(q)}`)
};

// Best quiz scores, kept in this browser only.
export const scores = {
  get() { try { return JSON.parse(localStorage.getItem("psyx-quiz") || "{}"); } catch { return {}; } },
  set(id, v) {
    try { const s = scores.get(); s[id] = Math.max(s[id] || 0, v); localStorage.setItem("psyx-quiz", JSON.stringify(s)); } catch { /* storage off */ }
  }
};
