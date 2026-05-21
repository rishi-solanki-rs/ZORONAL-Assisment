const express = require('express');
const router = express.Router();
const {
  createCompany,
  getCompanies,
  getCompanyById,
  deleteCompany,
} = require('../controllers/companyController');

router.post('/', createCompany);
router.get('/', getCompanies);
router.get('/:id', getCompanyById);
router.delete('/:id', deleteCompany);

module.exports = router;
