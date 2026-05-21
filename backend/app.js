const express = require('express');
const cors = require('cors');
const companyRoutes = require('./routes/companyRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const errorMiddleware = require('./middleware/errorMiddleware');

const app = express();

// CORS
app.use(cors({ origin: 'https://zoronal-assisment-1.onrender.com', methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'] }));

// JSON body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok', message: 'ReviewRate API is running' }));

// API Routes
app.use('/api/companies', companyRoutes);
app.use('/api/reviews', reviewRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.originalUrl} not found` });
});

// Error handler
app.use(errorMiddleware);

module.exports = app;
