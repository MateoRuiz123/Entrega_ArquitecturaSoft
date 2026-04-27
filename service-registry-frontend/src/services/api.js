const API_BASE = 'http://localhost:3000/api/services';

async function handleResponse(response) {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || `Error ${response.status}`);
  }
  return data;
}

export const serviceApi = {
  getAll: async () => {
    const res = await fetch(API_BASE);
    return handleResponse(res);
  },

  getById: async (id) => {
    const res = await fetch(`${API_BASE}/${id}`);
    return handleResponse(res);
  },

  search: async (name) => {
    const res = await fetch(`${API_BASE}/search/${encodeURIComponent(name)}`);
    return handleResponse(res);
  },

  create: async (serviceData) => {
    const res = await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(serviceData),
    });
    return handleResponse(res);
  },

  update: async (id, serviceData) => {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(serviceData),
    });
    return handleResponse(res);
  },

  delete: async (id) => {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: 'DELETE',
    });
    return handleResponse(res);
  },
};
