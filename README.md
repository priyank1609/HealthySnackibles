# CRAVELO

MERN storefront for **CRAVELO** — jaggery bites, powders, and wellness combos.

## Stack

- **MongoDB** — products, orders, contact messages
- **Express** — REST API (`/api/products`, `/api/orders`, `/api/contact`)
- **React + Vite** — storefront (Home, Shop, Product, Cart, Checkout, About, Contact)
- **Node.js** — single deploy: Express serves the built React app

Product images currently use the same CDN URLs as GudWorld (placeholder until you add your own assets).

## Quick start (local)

### 1. Prerequisites

- Node.js 18+
- MongoDB is **optional** locally — file DB works out of the box (`USE_FILE_DB=true`)

### 2. Install

```bash
npm install
npm run install:all
```

### 3. Configure

```bash
cp server/.env.example server/.env
```

Default `.env` uses file storage. For MongoDB / Atlas:

```
USE_FILE_DB=false
MONGODB_URI=mongodb+srv://USER:PASS@CLUSTER/healthy-snackibles
```

Then seed:

```bash
npm run seed
```

### 4. Run

```bash
npm run dev
```

- Storefront: http://localhost:5173  
- API: http://localhost:5001/api/health  

## Easy deploy (recommended)

### Option A — Render (one web service)

1. Push this repo to GitHub.
2. Create a free MongoDB Atlas database and copy the connection string.
3. In [Render](https://render.com), create a **Web Service** from the repo (or use `render.yaml`).
4. Set env vars:
   - `USE_FILE_DB=false`
   - `MONGODB_URI` — Atlas URI
   - `CLIENT_URL` — your Render URL (e.g. `https://healthy-snackibles.onrender.com`)
   - `NODE_ENV=production`
5. Build: `npm install && npm run install:all && npm run build`
6. Start: `npm start --prefix server`
7. After first deploy, run seed once (Render shell): `npm run seed --prefix server`

The Express server serves `client/dist`, so you only need **one** service.

### Option B — Railway / Fly.io

Same idea: one Node service, set `MONGODB_URI`, build the client, start the server.

### Option C — Split hosting

- Frontend on Vercel/Netlify (`client/`, set `VITE_API_URL` to your API)
- Backend on Render/Railway
- MongoDB on Atlas

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | API + Vite together |
| `npm run build` | Production React build |
| `npm start` | Serve API (+ static frontend if built) |
| `npm run seed` | Load 18 GudWorld-like products |

## Free online deploy (showcase)

Best free combo for this app: **MongoDB Atlas** (database) + **Render** (website).

### 1) Push code to GitHub

Commit and push this project (your remote is already `HealthySnackibles`).

### 2) Free MongoDB (Atlas)

1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas) → create a free **M0** cluster  
2. Create a database user (username + password)  
3. Network Access → allow `0.0.0.0/0` (so Render can connect)  
4. Connect → Drivers → copy URI, e.g.

```
mongodb+srv://USER:PASS@cluster0.xxxxx.mongodb.net/healthy-snackibles?retryWrites=true&w=majority
```

### 3) Free web host (Render)

1. Go to [render.com](https://render.com) → **New → Web Service** → connect your GitHub repo  
2. Settings:
   - **Build:** `npm install && npm run install:all && npm run build`
   - **Start:** `npm start --prefix server`
3. Environment variables:

| Key | Value |
|---|---|
| `NODE_ENV` | `production` |
| `USE_FILE_DB` | `false` |
| `MONGODB_URI` | your Atlas URI |
| `JWT_SECRET` | any long random string |
| `JWT_EXPIRES` | `7d` |
| `CLIENT_URL` | your Render URL, e.g. `https://healthy-snackibles.onrender.com` |

4. Deploy  
5. After first deploy, open **Render Shell** and seed once:

```bash
npm run seed --prefix server
```

Sample login after seed:
- `priya@cravelo.co` / `Cravelo@123`

### Notes

- Render free tier **sleeps after ~15 min idle** — first open can take 30–60s  
- Local Docker Mongo is only for your Mac; online must use Atlas  
- Share the Render URL with anyone  

### Optional alternatives

| Part | Free options |
|---|---|
| DB | MongoDB Atlas M0 |
| Full app (API + UI) | Render, Railway trial, Fly.io free allowance |
| Frontend only | Vercel / Netlify (then host API separately on Render) |

For a simple showcase, **Atlas + one Render web service** is enough.


App uses Docker MongoDB at `mongodb://127.0.0.1:27017/healthy-snackibles`.

Collections: `users`, `products`, `orders`, `contacts`.

### Sample user

```
Email:    priya@cravelo.co
Password: Cravelo@123
```

Seed creates this user with **4 sample orders**.

Pages: `/signin`, `/signup`, `/account`, `/account/orders`, `/account/orders/:id`, `/account/profile`.

Checkout requires sign-in and links orders to the logged-in user.


- Brand: **CRAVELO**
- Free shipping threshold: ₹499
- Promo messaging mirrors GudWorld-style banners (`SWEET20`, etc.) — swap when you have your own offers
- Replace CDN product images with your own when ready
