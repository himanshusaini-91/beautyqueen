# BeautyQueen — MERN Stack (MongoDB + NestJS + React)

Full-stack implementation of the BeautyQueen skincare storefront and studio treatments site (`https://nicks-cushy-23836868.figma.site/`).

## Stack

- **Database:** MongoDB (Mongoose via `@nestjs/mongoose`)
- **Backend:** NestJS (TypeScript, REST API, `class-validator`, automatic idempotent seeding on startup)
- **Frontend:** React.js 18 + Vite + TypeScript + Tailwind CSS
- **Deployment:** Vercel Services (Beta) via [vercel.json](./vercel.json) — ships both `frontend` and `backend` in one atomic Vercel project.

## Project Structure

```
beautyqueen/
├── backend/                  # NestJS + MongoDB API (port 4000)
│   └── src/
│       ├── cart/             # Session-based shopping bag (auto-seeded with 2 items)
│       ├── common/           # Shipping threshold & fee constants
│       ├── orders/           # Server-validated demo order checkout
│       ├── products/         # Skincare catalog with filter/search/sort
│       ├── seed/             # Auto-seeds products & treatments on startup
│       └── treatments/       # Beauty Studio treatments
├── frontend/                 # React + Vite + Tailwind CSS (port 5173)
│   ├── public/images/        # Local BeautyQueen .webp photography assets
│   └── src/
│       ├── components/       # Header, Footer, Toast, ProductCard, Icons
│       ├── lib/              # API client & INR formatting helpers
│       └── pages/            # HomePage, ShopPage, PaymentPage
├── vercel.json               # Vercel Services config (/api -> backend, /* -> frontend)
└── docker-compose.yml        # Local MongoDB 7 container
```

## Getting Started (Local)

### 1. Start MongoDB
Use Docker Compose (or your local MongoDB / MongoDB Atlas URI in `backend/.env`):
```bash
cd beautyqueen
docker compose up -d
```

### 2. Start the NestJS Backend
```bash
cd beautyqueen/backend
npm install
npm run start:dev
```
The API runs at `http://localhost:4000/api` and automatically seeds the 4 products and 2 treatments into MongoDB on first startup.

### 3. Start the React Frontend
```bash
cd beautyqueen/frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser. Vite proxies `/api` requests directly to `http://localhost:4000`.

## Deploying to Vercel

This project includes a [vercel.json](./vercel.json) configured with **Vercel Services** (in Beta on all plans) so both the React frontend and NestJS backend deploy together under one URL:
- `/api/*` → routed to `backend` (NestJS)
- `/*` → routed to `frontend` (React/Vite SPA)

### Prerequisites
1. **MongoDB Atlas** (or a managed MongoDB URI) — `localhost:27017` is not reachable from Vercel.
2. **Vercel CLI** installed and signed in:
   ```bash
   npm i -g vercel
   vercel login
   ```

### Deploy Steps
1. From `e:\tts\beautyqueen`, link the project:
   ```bash
   cd e:\tts\beautyqueen
   vercel link
   ```
2. Add your production environment variables in Vercel (or via CLI):
   ```bash
   vercel env add MONGODB_URI production
   vercel env add CORS_ORIGIN production
   ```
   - `MONGODB_URI`: your MongoDB Atlas connection string (e.g. `mongodb+srv://...`)
   - `CORS_ORIGIN`: your deployed Vercel URL (or `*` while testing previews)
3. Deploy preview, then production:
   ```bash
   vercel            # preview deployment
   vercel --prod     # production deployment
   ```
4. Verify:
   - Open your deployed URL to check Home, Shop, Bag, Treatments, and Payment.
   - Check `/api/health` and `/api/products`.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |
| `GET` | `/api/products` | List products (`?category=`, `?search=`, `?sort=featured\|low\|high`) |
| `GET` | `/api/products/:id` | Get single product by ID or slug |
| `GET` | `/api/treatments` | List studio treatments |
| `GET` | `/api/cart` | Get session shopping bag (header `x-session-id`) |
| `POST` | `/api/cart/items` | Add item to bag (`{ productId, quantity }`) |
| `PATCH` | `/api/cart/items/:productId` | Update quantity (`0` removes item) |
| `DELETE` | `/api/cart/items/:productId` | Remove item from bag |
| `DELETE` | `/api/cart` | Clear bag |
| `POST` | `/api/orders` | Place demo order (server calculates totals & clears cart) |
| `GET` | `/api/orders` | List orders for current session |
