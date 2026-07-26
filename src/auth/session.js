const TOKEN_KEY = 'accessToken';
const LEGACY_TOKEN_KEY = 'authToken';
const ROLES_KEY = 'userRoles';
const USER_KEY = 'currentUser';

function parseJwtPayload(token) {
  try {
    const payload = token.split('.')[1];
    if (!payload) return {};
    const normalized = payload.replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(window.atob(normalized));
  } catch {
    return {};
  }
}

function normalizeRoles(roles) {
  if (!Array.isArray(roles)) return [];
  return roles.map((role) => String(role));
}

export function getAuthToken() {
  return localStorage.getItem(TOKEN_KEY) || localStorage.getItem(LEGACY_TOKEN_KEY);
}

export function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
}

export function getStoredRoles() {
  try {
    return normalizeRoles(JSON.parse(localStorage.getItem(ROLES_KEY)));
  } catch {
    return [];
  }
}

export function hasRole(role) {
  return getStoredRoles().includes(role);
}

export function isAuthenticated() {
  return Boolean(getAuthToken());
}

export function setAuthSession({ token, roles = [], user = null }) {
  const jwtPayload = token ? parseJwtPayload(token) : {};
  const tokenRoles = jwtPayload.roles || jwtPayload.authorities || [];
  const normalizedRoles = normalizeRoles(roles.length ? roles : tokenRoles);

  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.removeItem(LEGACY_TOKEN_KEY);
  }
  localStorage.setItem(ROLES_KEY, JSON.stringify(normalizedRoles));
  if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));

  localStorage.setItem('isAuthenticated', 'true');
  localStorage.setItem('userRole', normalizedRoles.includes('ROLE_ADMIN') ? 'admin' : 'user');
}

export function clearAuthSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(LEGACY_TOKEN_KEY);
  localStorage.removeItem(ROLES_KEY);
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem('isAuthenticated');
  localStorage.removeItem('userRole');
}
