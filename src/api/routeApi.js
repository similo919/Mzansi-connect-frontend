import { apiRequest } from './apiClient';

function extractList(response) {
  if (Array.isArray(response?.data)) {
    return response.data;
  }

  if (Array.isArray(response?.data?.content)) {
    return response.data.content;
  }

  if (Array.isArray(response)) {
    return response;
  }

  if (Array.isArray(response?.content)) {
    return response.content;
  }

  return [];
}

export async function fetchAreas() {
  const response = await apiRequest(
    '/areas?page=0&size=100&sortBy=name&sortDirection=asc'
  );

  return extractList(response);
}

export async function searchRoutes(
  startingAreaId,
  destinationAreaId
) {
  const parameters = new URLSearchParams({
    startingAreaId: String(startingAreaId),
    destinationAreaId: String(destinationAreaId),
    page: '0',
    size: '20',
  });

  const response = await apiRequest(
    `/routes?${parameters.toString()}`
  );

  return response?.data?.content ?? [];
}

export async function fetchCurrentFare(routeId) {
  const parameters = new URLSearchParams({
    routeId: String(routeId),
  });

  const response = await apiRequest(
    `/fares/current?${parameters.toString()}`
  );

  const fares = extractList(response);
  if (fares.length > 0) {
    return fares[0];
  }

  return response?.data ?? null;
}

export const getAreas = fetchAreas;
export const getRoutes = searchRoutes;
export const getCurrentFare = fetchCurrentFare;
