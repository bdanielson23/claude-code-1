const BASE = '/api';

export const getSneakers = () =>
  fetch(`${BASE}/sneakers`).then(r => r.json());

export const getSneakerById = (id) =>
  fetch(`${BASE}/sneakers/${id}`).then(r => r.json());

export const uploadSneaker = (file) => {
  const form = new FormData();
  form.append('photo', file);
  return fetch(`${BASE}/sneakers/upload`, { method: 'POST', body: form }).then(r => r.json());
};

export const deleteSneaker = (id) =>
  fetch(`${BASE}/sneakers/${id}`, { method: 'DELETE' }).then(r => r.json());

export const refreshPrices = (id) =>
  fetch(`${BASE}/prices/refresh/${id}`, { method: 'POST' }).then(r => r.json());
