# TechShop - Full-Stack MERN E-Commerce

TechShop is a full-stack ecommerce app for tech products. The project is split into an Express/MongoDB API and a Vite/React frontend.

## Project Structure

```text
TechShop/
  backend/              Express API, MongoDB models, route controllers
    config/             Cloudinary and environment helpers
    controllers/        Request handlers grouped by domain
    middleware/         Auth and role guards
    models/             Mongoose schemas
    routes/             API route definitions
    utils/              Shared backend helpers
  frontend/             React app built with Vite
    src/components/     Reusable UI components
    src/pages/          Buyer, seller, auth, and product pages
    src/store/          Zustand state
    src/utils/          API client helpers
```

## Local Setup

1. Install backend dependencies:

```bash
cd backend
npm install
```

2. Create `backend/.env` from `backend/.env.example`.

3. Install frontend dependencies:

```bash
cd ../frontend
npm install
```

4. Create `frontend/.env` from `frontend/.env.example`.

5. Start both apps in separate terminals:

```bash
# Backend API: http://localhost:5000
cd backend
npm run dev

# Frontend: http://localhost:5173
cd frontend
npm run dev
```

The Vite dev server proxies `/api` requests to `http://localhost:5000`.

## Environment Variables

Backend:

| Key | Required | Notes |
| --- | --- | --- |
| `PORT` | No | Defaults to `5000` |
| `NODE_ENV` | No | Use `production` in deployed environments |
| `MONGODB_URL` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Long random secret used for access tokens |
| `CLOUDINARY_CLOUD_NAME` | Yes | Required for product image uploads |
| `CLOUDINARY_API_KEY` | Yes | Required for product image uploads |
| `CLOUDINARY_API_SECRET` | Yes | Required for product image uploads |
| `STRIPE_SECRET_KEY` | Yes | Required for payment intents and webhooks |
| `STRIPE_WEBHOOK_SECRET` | Recommended | Required to verify Stripe webhook signatures |
| `CLIENT_URL` | No | Comma-separated allowed frontend origins |

Frontend:

| Key | Required | Notes |
| --- | --- | --- |
| `VITE_API_URL` | No | Defaults to `/api`; use deployed API URL in production |
| `VITE_STRIPE_PK` | Yes | Stripe publishable key |

## Scripts

From the repository root:

```bash
npm run install:all
npm run dev:backend
npm run dev:frontend
npm run build
npm start
```

Backend-only:

```bash
cd backend
npm run dev
npm start
```

Frontend-only:

```bash
cd frontend
npm run dev
npm run build
npm run preview
```

## Deployment

`render.yaml` defines both services for Render:

- `techshop-backend`: Node web service from `backend/`
- `techshop-frontend`: static site from `frontend/`

For Vercel frontend deployment, use:

- Root Directory: `frontend`
- Build Command: `npm run build`
- Output Directory: `dist`

Set production environment variables in the deployment provider. Do not commit real secrets to the repository.

## Test Payments

Use Stripe test card `4242 4242 4242 4242` with any future expiry and any CVC.
