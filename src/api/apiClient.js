const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function buildUrl(path) {
  if (!API_BASE_URL) {
    throw new Error('VITE_API_BASE_URL is not configured.');
  }

  return `${API_BASE_URL}${path}`;
}

export async function apiRequest(path, options = {}) {
  const accessToken = localStorage.getItem('accessToken');

  const headers = {
    Accept: 'application/json',
    ...options.headers,
  };

  if (options.body) {
    headers['Content-Type'] = 'application/json';
  }

  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  const response = await fetch(buildUrl(path), {
    ...options,
    headers,
  });

  const responseBody = await response.json().catch(() => null);

  if (!response.ok) {
    if (response.status === 401) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('authToken');
      localStorage.removeItem('userRoles');
      localStorage.removeItem('currentUser');
      localStorage.removeItem('isAuthenticated');
      localStorage.removeItem('userRole');

      if (window.location.pathname !== '/login') {
        window.location.assign('/login');
      }
    }

    const error = new Error(responseBody?.message || `Request failed with status ${response.status}`);
    error.response = {
      status: response.status,
      data: responseBody,
    };
    throw error;
  }

  return responseBody;
}
