# 🌾 AgriServe — MERN Stack

AI-powered agricultural services platform: **Machinery · Manpower · Transport**

---

## 📁 Project Structure

```
agriserve-mern/
├── server/                  # Express + MongoDB backend
│   ├── src/
│   │   ├── models/          # User, Provider, Booking, Transport
│   │   ├── routes/          # auth, providers, bookings, transport, services
│   │   ├── middleware/       # JWT auth, DB seeder
│   │   └── index.js
│   └── .env
├── client/                  # React + Vite frontend
│   └── src/
│       ├── pages/           # Auth, Home, Services, Transport, Bookings, Profile
│       ├── components/      # Layout, BookingModal, AIChat
│       ├── context/         # AuthContext, ToastContext
│       ├── assets/          # logo.js (embedded logo)
│       └── api.js           # Axios client
├── render.yaml              # Render.com backend deploy config
├── netlify.toml             # Netlify frontend deploy config
└── package.json
```

---

## 🚀 Local Development

### Prerequisites
- Node.js 18+
- MongoDB (local or MongoDB Atlas free tier)

### 1. Clone & Install

```bash
git clone <your-repo-url> agriserve-mern
cd agriserve-mern

# Install all dependencies
cd server && npm install
cd ../client && npm install
```

### 2. Configure Environment

Edit `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/agriserve   # or MongoDB Atlas URI
JWT_SECRET=agriserve_super_secret_2024
CLIENT_URL=http://localhost:5173
```

### 3. Run Dev Servers

```bash
# Terminal 1 — Backend (port 5000)
cd server && npm run dev

# Terminal 2 — Frontend (port 5173)
cd client && npm run dev
```

Open: **http://localhost:5173**

---

## ☁️ FREE Deployment (Production)

### Step 1 — MongoDB Atlas (Free Database)
1. Go to https://www.mongodb.com/cloud/atlas/register
2. Create a free cluster (M0 — always free)
3. Create a database user & get connection string:
   `mongodb+srv://<user>:<pass>@cluster0.xxxxx.mongodb.net/agriserve`

### Step 2 — Backend on Render.com (Free)
1. Push code to GitHub
2. Go to https://render.com → New Web Service
3. Connect your GitHub repo
4. Set Root Directory: `server`
5. Build Command: `npm install`
6. Start Command: `npm start`
7. Add Environment Variables:
   - `MONGO_URI` → your Atlas URI
   - `JWT_SECRET` → any random string
   - `CLIENT_URL` → your Netlify URL (after step 3)
8. Deploy → copy your Render URL e.g. `https://agriserve-api.onrender.com`

### Step 3 — Frontend on Netlify (Free)
1. Go to https://app.netlify.com → New site from Git
2. Connect GitHub → select repo
3. Base directory: `client`
4. Build command: `npm run build`
5. Publish directory: `client/dist`
6. Add environment variable:
   - `VITE_API_URL` → your Render backend URL
7. Deploy!

> Update `client/src/api.js` baseURL to use `import.meta.env.VITE_API_URL` for production.

---

## 🔌 API Endpoints

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | /api/auth/register | — | Register new user |
| POST | /api/auth/login | — | Login |
| GET | /api/auth/me | ✅ | Current user |
| GET | /api/providers | — | List providers (filter: category, search) |
| GET | /api/providers/:id | — | Single provider |
| GET | /api/bookings | ✅ | User's bookings |
| POST | /api/bookings | ✅ | Create booking |
| PATCH | /api/bookings/:id/cancel | ✅ | Cancel booking |
| DELETE | /api/bookings/:id | ✅ | Delete booking |
| GET | /api/transport | — | Available vehicles |
| GET | /api/services/stats | ✅ | Dashboard stats |
| GET | /api/services/ai-tips | — | AI recommendations |
| POST | /api/services/ai-chat | ✅ | AI chat response |

---

## ✨ Features

- **Auth** — JWT login/register with role selection (Farmer / Provider / Driver)
- **Home** — Personalized dashboard, stats, AI tips, recent activity
- **Services** — 8+ providers across Machinery, Manpower, Well & Bore with search + filter
- **Transport** — AI route optimizer, 3 vehicle types with booking
- **Bookings** — Full CRUD, cancel, filter by status
- **AI Chat** — Backend-powered contextual farming assistant
- **DB Seeding** — Auto-seeds providers & transport on first run
- **Responsive** — Mobile-first, max-width 480px app shell
