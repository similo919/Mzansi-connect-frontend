import { normalizeUser, setAuthSession } from '../auth/session';
import { apiRequest } from './apiClient';

function getLoginPayload(response) {
  return response?.data || response || {};
}

function getAccessToken(response) {
  const payload = getLoginPayload(response);
  return payload.accessToken || payload.token || payload.jwt || payload.bearerToken;
}

function getRoles(response) {
  const payload = getLoginPayload(response);
  return payload.roles || payload.authorities || payload.user?.roles || response?.roles || [];
}

export function registerUser(formData) {
  return apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify({
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      password: formData.password,
      confirmPassword: formData.confirmPassword,
    }),
  });
}

export async function loginUser(email, password) {
  const response = await apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      email,
      password,
    }),
  });

  const accessToken = getAccessToken(response);
  if (!accessToken) {
    throw new Error('Login response did not include an access token.');
  }

  setAuthSession({
    token: accessToken,
    roles: getRoles(response),
    user: getLoginPayload(response).user || null,
  });

  return response;
}

export function getCurrentUser() {
  return apiRequest('/auth/me').then(normalizeUser);
}

export function logoutUser() {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('authToken');
  localStorage.removeItem('userRoles');
  localStorage.removeItem('currentUser');
  localStorage.removeItem('isAuthenticated');
  localStorage.removeItem('userRole');
}
