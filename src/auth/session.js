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

function unwrapUserPayload(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return null;

  const wrapperKeys = ['user', 'data', 'profile', 'account'];
  for (const key of wrapperKeys) {
    if (payload[key] && typeof payload[key] === 'object' && !Array.isArray(payload[key])) {
      return unwrapUserPayload(payload[key]);
    }
  }

  return payload;
}

function getEmailCandidate(user) {
  const email = user.email || user.emailAddress || user.username || user.sub;
  return typeof email === 'string' && email.includes('@') ? email : user.email;
}

export function normalizeUser(user) {
  const payload = unwrapUserPayload(user);
  if (!payload) return null;

  const firstName = payload.firstName || payload.firstname || payload.first_name || payload.givenName || payload.given_name;
  const lastName = payload.lastName || payload.lastname || payload.last_name || payload.familyName || payload.family_name;
  const displayName = payload.displayName || payload.fullName || payload.name || [firstName, lastName].filter(Boolean).join(' ');
  const roles = normalizeRoles(payload.roles || payload.authorities || []);

  return {
    ...payload,
    firstName,
    lastName,
    displayName,
    email: getEmailCandidate(payload),
    roles,
  };
}

export function getAuthToken() {
  return localStorage.getItem(TOKEN_KEY) || localStorage.getItem(LEGACY_TOKEN_KEY);
}

export function getStoredUser() {
  try {
    return normalizeUser(JSON.parse(localStorage.getItem(USER_KEY)));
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
  const normalizedUser = normalizeUser(user);
  const normalizedRoles = normalizeRoles(roles.length ? roles : normalizedUser?.roles?.length ? normalizedUser.roles : tokenRoles);

  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.removeItem(LEGACY_TOKEN_KEY);
  }
  localStorage.setItem(ROLES_KEY, JSON.stringify(normalizedRoles));
  if (normalizedUser) localStorage.setItem(USER_KEY, JSON.stringify(normalizedUser));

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
