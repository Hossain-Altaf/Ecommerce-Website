# ShopEase — MERN E-commerce Platform

Full-stack e-commerce app: authentication, product catalog with search/filter,
categories, cart, checkout (Cash on Delivery), order tracking, reviews,
and an admin dashboard with sales analytics.

## Structure

```
ecommerce-app/
├── backend/            Express + MongoDB API
│   ├── config/         DB & Cloudinary config
│   ├── models/          Mongoose schemas (User, Product, Category, Order, Review)
│   ├── controllers/    Route handler logic, one file per resource
│   ├── routes/         Express routers, one file per resource
│   ├── middleware/     Auth, error handling, file upload
│   ├── utils/           Token generator, DB seeder
│   └── server.js       App entry point
└── frontend/            React (Vite) client
    └── src/
        ├── api/         Axios instance + one service file per resource
        ├── context/     AuthContext, CartContext (React Context, no Redux)
        ├── components/ Shared UI (Navbar, ProductCard, route guards, etc.)
        └── pages/        One file per route, admin pages under pages/admin/
```

## Setup

### Backend
```
cd backend
npm install
cp .env.example .env      # fill in MONGO_URI, JWT_SECRET, Cloudinary keys
npm run seed               # creates an admin user (admin@example.com / admin123) + sample categories
npm run dev                 # starts on http://localhost:5000
```

### Frontend
```
cd frontend
npm install
cp .env.example .env
npm run dev                 # starts on http://localhost:5173
```

## Notes

- **Auth**: JWT, stored in `localStorage` on the client, sent as `Authorization: Bearer <token>`.
- **Payments**: Cash on Delivery only for now. `Order.paymentMethod` and the checkout flow
  are structured so a gateway (Stripe/SSLCommerz) can be dropped in later without restructuring.
- **Images**: product images upload to Cloudinary via `multer` (memory storage) + `cloudinary` SDK.
- **Admin dashboard**: revenue over time, order status breakdown, top-selling products,
  low-stock alerts — all computed with MongoDB aggregation pipelines in `adminController.js`.
- **Order tracking**: each order keeps a `statusHistory` array so you can show a timeline,
  not just the current state.
- Change the default admin password immediately after first login in a real deployment.
