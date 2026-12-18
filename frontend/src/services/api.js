const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000/api";

export async function getJson(path) {
  const response = await fetch(`${API_BASE}${path}`);
  if (!response.ok) throw new Error(`Request failed (${response.status})`);
  return response.json();
}
