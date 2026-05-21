const express = require('express');
const router = express.Router();
const {
  createReview,
  getReviewsByCompany,
  likeReview,
} = require('../controllers/reviewController');

router.post('/', createReview);
router.patch('/like/:reviewId', likeReview); // Must be before /:companyId
router.get('/:companyId', getReviewsByCompany);

module.exports = router;
