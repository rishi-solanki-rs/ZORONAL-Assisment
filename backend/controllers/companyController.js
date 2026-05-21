const Company = require('../models/Company');
const Review = require('../models/Review');
const { calculateAvgRating } = require('../utils/helpers');

// @desc    Create a new company
// @route   POST /api/companies
const createCompany = async (req, res, next) => {
  try {
    const { companyName, logo, location, city, foundedOn, description } = req.body;

    if (!companyName || !location || !city || !foundedOn) {
      return res.status(400).json({ message: 'Please fill all required fields' });
    }

    const company = await Company.create({
      companyName,
      logo: logo || '',
      location,
      city,
      foundedOn,
      description: description || '',
    });

    res.status(201).json(company);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all companies with search/filter/sort
// @route   GET /api/companies
const getCompanies = async (req, res, next) => {
  try {
    const { search, city, sort } = req.query;

    let query = {};
    if (search) {
      query.companyName = { $regex: search, $options: 'i' };
    }
    if (city && city.trim()) {
      query.city = { $regex: city.trim(), $options: 'i' };
    }

    let sortOption = {};
    if (sort === 'name') sortOption = { companyName: 1 };
    else if (sort === 'oldest') sortOption = { createdAt: 1 };
    else sortOption = { createdAt: -1 }; // default: newest

    const companies = await Company.find(query).sort(sortOption);

    // Attach avg rating and total reviews to each company
    const companiesWithStats = await Promise.all(
      companies.map(async (company) => {
        const reviews = await Review.find({ companyId: company._id });
        const avgRating = calculateAvgRating(reviews);
        return {
          ...company.toObject(),
          avgRating,
          totalReviews: reviews.length,
        };
      })
    );

    res.json({
      count: companiesWithStats.length,
      companies: companiesWithStats,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single company by ID with stats
// @route   GET /api/companies/:id
const getCompanyById = async (req, res, next) => {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    const reviews = await Review.find({ companyId: company._id });
    const avgRating = calculateAvgRating(reviews);

    res.json({
      ...company.toObject(),
      avgRating,
      totalReviews: reviews.length,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a company and its reviews
// @route   DELETE /api/companies/:id
const deleteCompany = async (req, res, next) => {
  try {
    const company = await Company.findByIdAndDelete(req.params.id);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }
    // Cascade delete reviews
    await Review.deleteMany({ companyId: req.params.id });

    res.json({ message: 'Company and its reviews deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { createCompany, getCompanies, getCompanyById, deleteCompany };
