/**
 * Calculate average rating from an array of reviews
 * @param {Array} reviews - Array of review objects with rating field
 * @returns {number} - Average rating rounded to 1 decimal
 */
const calculateAvgRating = (reviews) => {
  if (!reviews || reviews.length === 0) return 0;
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  return parseFloat((sum / reviews.length).toFixed(1));
};

/**
 * Paginate an array
 * @param {Array} data
 * @param {number} page
 * @param {number} limit
 */
const paginate = (data, page = 1, limit = 10) => {
  const start = (page - 1) * limit;
  const end = start + limit;
  return {
    data: data.slice(start, end),
    total: data.length,
    page,
    pages: Math.ceil(data.length / limit),
  };
};

module.exports = { calculateAvgRating, paginate };
