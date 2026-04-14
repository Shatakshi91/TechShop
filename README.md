# ⚡ TechShop – Full-Stack MERN E-Commerce

Premium tech gadgets store built with the MERN stack. Dark navy + electric cyan theme.

---

## 🚀 Quick Start

```bash
# Backend
cd backend && npm install && npm run dev   # http://localhost:5000

# Frontend (new terminal)
cd frontend && npm install && npm run dev  # http://localhost:5173
```

---

## 🌐 Deploy on Render (Backend)

1. New **Web Service** → connect GitHub repo
2. **Root Directory:** `backend`
3. **Build Command:** `npm install`
4. **Start Command:** `npm start`
5. Environment Variables:

| Key | Value |
|-----|-------|
| `MONGODB_URL` | MongoDB Atlas URI |
| `JWT_SECRET` | `Shatakshi@12345` |
| `CLOUDINARY_CLOUD_NAME` | `dqm0zyrdx` |
| `CLOUDINARY_API_KEY` | `678241749286879` |
| `CLOUDINARY_API_SECRET` | your secret |
| `STRIPE_SECRET_KEY` | your key |
| `CLIENT_URL` | your Vercel frontend URL |
| `NODE_ENV` | `production` |

---

## 🌐 Deploy Frontend on Vercel

1. New Project → import GitHub repo
2. **Root Directory:** `frontend`
3. **Build Command:** `npm run build`
4. **Output Directory:** `dist`
5. Environment Variables:

| Key | Value |
|-----|-------|
| `VITE_API_URL` | `https://your-backend.onrender.com/api` |
| `VITE_STRIPE_PK` | `pk_test_your_publishable_key` |

The `vercel.json` handles React Router rewrites automatically.

---

## 📁 Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, Zustand, Axios, React Router, Stripe.js
- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, Cloudinary, Stripe
- **Theme:** Dark navy (#060d3a) + Electric cyan (#06b6d4) + Violet (#8b5cf6)

## 🧪 Stripe Test Card

`4242 4242 4242 4242` · Any future expiry · Any CVC

---

## 📂 Categories

Laptops · Smartphones · Tablets · Headphones · Cameras · Gaming · Smart Home · Accessories · Wearables · Others
