const API_BASE = import.meta.env.VITE_API_URL || '';
const TOKEN_KEY = 'hsc-token';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

async function request(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export const api = {
  getProducts: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/api/products${qs ? `?${qs}` : ''}`);
  },
  getProduct: (slug) => request(`/api/products/${slug}`),
  createOrder: (payload) =>
    request('/api/orders', { method: 'POST', body: JSON.stringify(payload) }),
  getOrder: (id) => request(`/api/orders/${id}`),
  getMyOrders: () => request('/api/orders/mine'),
  contact: (payload) =>
    request('/api/contact', { method: 'POST', body: JSON.stringify(payload) }),
  signup: (payload) =>
    request('/api/auth/signup', { method: 'POST', body: JSON.stringify(payload) }),
  signin: (payload) =>
    request('/api/auth/signin', { method: 'POST', body: JSON.stringify(payload) }),
  me: () => request('/api/auth/me'),
  updateProfile: (payload) =>
    request('/api/auth/me', { method: 'PUT', body: JSON.stringify(payload) }),
  addAddress: (payload) =>
    request('/api/auth/me/addresses', { method: 'POST', body: JSON.stringify(payload) }),
  updateAddress: (id, payload) =>
    request(`/api/auth/me/addresses/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  setDefaultAddress: (id) =>
    request(`/api/auth/me/addresses/${id}/default`, { method: 'PUT' }),
  deleteAddress: (id) =>
    request(`/api/auth/me/addresses/${id}`, { method: 'DELETE' }),
  updatePassword: (payload) =>
    request('/api/auth/me/password', { method: 'PUT', body: JSON.stringify(payload) }),
};

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
