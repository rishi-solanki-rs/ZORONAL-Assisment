/**
 * Format ISO date string to "DD-MM-YYYY, HH:MM"
 */
export const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  const hh = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');
  return `${dd}-${mm}-${yyyy},  ${hh}:${min}`;
};

/**
 * Get rating label based on numeric rating
 */
export const getRatingLabel = (rating) => {
  if (rating >= 5) return 'Excellent';
  if (rating >= 4) return 'Satisfied';
  if (rating >= 3) return 'Average';
  if (rating >= 2) return 'Poor';
  return 'Terrible';
};

/**
 * Get initials from a full name
 */
export const getInitials = (name = '') => {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join('');
};

/**
 * Generate a consistent color from a string (for avatar backgrounds)
 */
export const stringToColor = (str = '') => {
  const colors = [
    'bg-violet-200 text-violet-700',
    'bg-blue-200 text-blue-700',
    'bg-emerald-200 text-emerald-700',
    'bg-rose-200 text-rose-700',
    'bg-amber-200 text-amber-700',
    'bg-cyan-200 text-cyan-700',
    'bg-pink-200 text-pink-700',
    'bg-indigo-200 text-indigo-700',
  ];
  const index = str.charCodeAt(0) % colors.length;
  return colors[index];
};

/**
 * Truncate text to given length
 */
export const truncate = (text, maxLength = 100) => {
  if (!text || text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
};
