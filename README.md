# Review&RATE — MERN Stack Company Review Platform

A full-stack company review platform built with MongoDB, Express.js, React (Vite), and Node.js. Users can browse companies, add companies, write reviews, rate them, and like/share reviews.

---

## 📸 Features

- **Company Listing** — Browse companies with search, city filter, and sort
- **Add Company** — Register new companies with full details
- **Company Details** — View company info, average rating, and all reviews
- **Add Review** — Submit star-rated reviews via an elegant modal
- **Review Sorting** — Sort by latest, highest rating, lowest rating
- **Like Reviews** — Like any review (one like per session)
- **Share Reviews** — Copy page link or use native share API
- **Responsive Design** — Works on desktop, tablet, and mobile

---

## 🗂️ Project Structure

```
reviewrate/
├── backend/                   # Node.js + Express API
│   ├── config/db.js           # MongoDB connection
│   ├── controllers/           # Business logic
│   ├── middleware/            # Error handling
│   ├── models/                # Mongoose schemas
│   ├── routes/                # API routes
│   ├── utils/helpers.js       # Utility functions
│   ├── app.js                 # Express app
│   ├── server.js              # Entry point
│   └── .env                   # Environment variables
│
└── frontend/                  # React + Vite app
    └── src/
        ├── api/axios.js       # Axios instance
        ├── components/        # Reusable UI components
        ├── context/           # Global state (Context API)
        ├── hooks/             # Custom React hooks
        ├── layouts/           # Page layouts
        ├── pages/             # Route pages
        ├── routes/            # React Router config
        ├── styles/            # Global CSS + Tailwind
        └── utils/             # Frontend utilities
```

---

## ⚙️ Prerequisites

- **Node.js** v18+ 
- **MongoDB** (local or MongoDB Atlas)
- **npm** v9+

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd reviewrate
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

#### Configure environment variables

Edit `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/reviewrate
NODE_ENV=development
```

> For **MongoDB Atlas**, replace `MONGO_URI` with your Atlas connection string:
> ```
> MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/reviewrate
> ```

#### Start backend

```bash
npm run dev    # Development with nodemon
# or
npm start      # Production
```

The API will run at **http://localhost:5000**

---

### 3. Frontend Setup

```bash
cd frontend
npm install
```

#### Configure environment variables

Edit `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

#### Start frontend

```bash
npm run dev
```

The app will run at **http://localhost:3000**

---

## 📡 API Endpoints

### Companies

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/companies` | Get all companies (supports `?search=`, `?city=`, `?sort=`) |
| `GET` | `/api/companies/:id` | Get company by ID with avg rating |
| `POST` | `/api/companies` | Create a new company |
| `DELETE` | `/api/companies/:id` | Delete a company (cascades reviews) |

**Query Parameters for GET /api/companies:**
- `search` — Search by company name (case-insensitive)
- `city` — Filter by city
- `sort` — `name` | `newest` | `oldest`

### Reviews

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/reviews/:companyId` | Get reviews for a company (supports `?sort=`) |
| `POST` | `/api/reviews` | Create a new review |
| `PATCH` | `/api/reviews/like/:reviewId` | Increment review likes |

**Query Parameters for GET /api/reviews/:companyId:**
- `sort` — `latest` | `highest` | `lowest`

---

## 🗃️ MongoDB Schemas

### Company
```js
{
  companyName: String (required),
  logo: String,
  location: String (required),
  city: String (required),
  foundedOn: String (required),
  description: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Review
```js
{
  companyId: ObjectId → Company (required),
  fullName: String (required),
  subject: String (required),
  reviewText: String (required),
  rating: Number 1–5 (required),
  likes: Number (default: 0),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🏗️ Build for Production

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
# Output in frontend/dist/
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite 5, Tailwind CSS |
| Routing | React Router DOM v6 |
| HTTP Client | Axios |
| Icons | React Icons |
| Notifications | React Toastify |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose |
| Dev Server | Nodemon |

---

## 📝 Environment Variables Reference

### Backend (`backend/.env`)

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `5000` | Server port |
| `MONGO_URI` | `mongodb://localhost:27017/reviewrate` | MongoDB connection string |
| `NODE_ENV` | `development` | Environment mode |

### Frontend (`frontend/.env`)

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_API_URL` | `http://localhost:5000/api` | Backend API base URL |

---

## 🔧 Run Commands Summary

```bash
# Backend
cd backend && npm install && npm run dev

# Frontend (in new terminal)
cd frontend && npm install && npm run dev
```

---

## 📦 Common Issues

**MongoDB connection error:** Make sure MongoDB is running locally (`mongod`) or use Atlas URI.

**CORS error:** The backend allows all origins by default. Adjust in `backend/app.js` if needed.

**Port in use:** Change `PORT` in `.env` or `server.port` in `vite.config.js`.
