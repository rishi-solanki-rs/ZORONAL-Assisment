const Review = require('../models/Review');
const Company = require('../models/Company');

// @desc    Create a new review
// @route   POST /api/reviews
const createReview = async (req, res, next) => {
  try {
    const { companyId, fullName, subject, reviewText, rating } = req.body;

    if (!companyId || !fullName || !subject || !reviewText || !rating) {
      return res.status(400).json({ message: 'Please fill all required fields' });
    }

    // Verify company exists
    const company = await Company.findById(companyId);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    const ratingNum = Number(rating);
    if (isNaN(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }

    const review = await Review.create({
      companyId,
      fullName,
      subject,
      reviewText,
      rating: ratingNum,
    });

    res.status(201).json(review);
  } catch (error) {
    next(error);
  }
};

// @desc    Get reviews for a company with sorting
// @route   GET /api/reviews/:companyId
const getReviewsByCompany = async (req, res, next) => {
  try {
    const { sort } = req.query;

    let sortOption = { createdAt: -1 }; // default: latest
    if (sort === 'highest') sortOption = { rating: -1, createdAt: -1 };
    else if (sort === 'lowest') sortOption = { rating: 1, createdAt: -1 };

    const reviews = await Review.find({ companyId: req.params.companyId }).sort(sortOption);

    res.json({
      count: reviews.length,
      reviews,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Like a review (increment likes)
// @route   PATCH /api/reviews/like/:reviewId
const likeReview = async (req, res, next) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.reviewId,
      { $inc: { likes: 1 } },
      { new: true }
    );

    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    res.json(review);
  } catch (error) {
    next(error);
  }
};

module.exports = { createReview, getReviewsByCompany, likeReview };
