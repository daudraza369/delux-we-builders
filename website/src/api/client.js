const API_BASE = '/api';

async function fetchApi(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || res.statusText);
  }
  return res.json();
}

export async function getSettings() {
  try {
    return await fetchApi('/settings');
  } catch {
    return null;
  }
}

export async function getGallery() {
  try {
    return await fetchApi('/gallery');
  } catch {
    return null;
  }
}

export async function getServices() {
  try {
    return await fetchApi('/services');
  } catch {
    return null;
  }
}

export async function submitInquiry(data) {
  return fetchApi('/inquiries', { method: 'POST', body: JSON.stringify(data) });
}

export function adminFetch(path, token, options = {}) {
  const headers = { Authorization: `Bearer ${token}`, ...options.headers };
  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }
  return fetch(`${API_BASE}/admin${path}`, { ...options, headers });
}
