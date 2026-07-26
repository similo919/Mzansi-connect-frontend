export function collectionFromResponse(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.content)) return data.content;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.data?.content)) return data.data.content;
  if (Array.isArray(data?.data?.items)) return data.data.items;
  return [];
}

export function formatDuration(minutes) {
  const totalMinutes = Number(minutes);
  if (!Number.isFinite(totalMinutes) || totalMinutes < 0) return 'Not available';

  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;

  if (!hours) return `${mins} minute${mins === 1 ? '' : 's'}`;
  if (!mins) return `${hours} hour${hours === 1 ? '' : 's'}`;
  return `${hours} hour${hours === 1 ? '' : 's'} ${mins} minute${mins === 1 ? '' : 's'}`;
}

export function formatFare(fare) {
  if (!fare) return 'Fare unavailable';
  const currency = fare.currency || 'ZAR';
  const amount = Number(fare.amount);
  if (!Number.isFinite(amount)) return `${currency} ${fare.amount}`;
  return `${currency} ${amount.toFixed(2)}`;
}

export function verificationLabel(status) {
  const labels = {
    UNVERIFIED: 'Unverified',
    COMMUNITY_VERIFIED: 'Community verified',
    RANK_VERIFIED: 'Rank verified',
    ADMIN_VERIFIED: 'Admin verified',
  };
  return labels[status] || status || 'Unverified';
}

export function verificationColor(status) {
  const colors = {
    UNVERIFIED: '#6b7280',
    COMMUNITY_VERIFIED: '#2563eb',
    RANK_VERIFIED: '#059669',
    ADMIN_VERIFIED: '#7c3aed',
  };
  return colors[status] || '#6b7280';
}
