import { apiRequest } from './apiClient';

function withParams(path, params) {
  if (!params) return path;

  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.set(key, String(value));
    }
  });

  const queryString = query.toString();
  return queryString ? `${path}?${queryString}` : path;
}

const api = {
  async get(path, config = {}) {
    const data = await apiRequest(withParams(path, config.params));
    return { data };
  },

  async post(path, body) {
    const data = await apiRequest(path, {
      method: 'POST',
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    return { data };
  },

  async put(path, body) {
    const data = await apiRequest(path, {
      method: 'PUT',
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    return { data };
  },

  async delete(path) {
    const data = await apiRequest(path, {
      method: 'DELETE',
    });
    return { data };
  },
};

export default api;
