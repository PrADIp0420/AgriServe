<p align="center">
  <img src="/client/src/assets/Agriserve%20Logo.png" alt="AgriServe logo" width="160" />
</p>

<h1 align="center">AgriServe</h1>
<p align="center"><b>AI-powered agricultural services platform</b><br/>Machinery · Manpower · Transport</p>

<p align="center">
  <img src="https://img.shields.io/badge/stack-MERN-3C873A.svg" alt="MERN Stack">
  <img src="https://img.shields.io/badge/node-18+-339933.svg?logo=node.js&logoColor=white" alt="Node 18+">
  <img src="https://img.shields.io/badge/frontend-React%20%2B%20Vite-646CFF.svg?logo=vite&logoColor=white" alt="React + Vite">
  <img src="https://img.shields.io/badge/database-MongoDB-47A248.svg?logo=mongodb&logoColor=white" alt="MongoDB">
</p>

<p align="center">
  🎥 <a href="https://drive.google.com/file/d/1q1vErbhkvVOfW4EdFb938JlBpu_f_TdI/view?usp=sharing"><b>Watch Demo Video</b></a>
</p>

---

## 📁 Project Structure

```
agriserve-mern/
├── server/                  # Express + MongoDB backend
│   ├── src/
│   │   ├── models/          # User, Provider, Booking, Transport
│   │   ├── routes/          # auth, providers, bookings, transport, services
│   │   ├── middleware/      # JWT auth, DB seeder
│   │   └── index.js
│   └── .env
├── client/                  # React + Vite frontend
│   └── src/
│       ├── pages/           # Auth, Home, Services, Transport, Bookings, Profile
│       ├── components/      # Layout, BookingModal, AIChat
│       ├── context/         # AuthContext, ToastContext
│       ├── assets/          # logo.js (embedded logo)
│       └── api.js           # Axios client
├── render.yaml               # Render.com backend deploy config
├── netlify.toml               # Netlify frontend deploy config
└── package.json
```

## ✨ Features

- **Auth** — JWT login/register with role selection (Farmer / Provider / Driver)
- **Home** — Personalized dashboard, stats, AI tips, recent activity
- **Services** — 8+ providers across Machinery, Manpower, Well & Bore with search + filter
- **Transport** — AI route optimizer, 3 vehicle types with booking
- **Bookings** — Full CRUD, cancel, filter by status
- **AI Chat** — Backend-powered contextual farming assistant
- **DB Seeding** — Auto-seeds providers & transport on first run
- **Responsive** — Mobile-first, max-width 480px app shell

## 🎥 Demo Video

Watch a walkthrough of AgriServe here: [https://drive.google.com/file/d/1q1vErbhkvVOfW4EdFb938JlBpu_f_TdI/view?usp=sharing](https://drive.google.com/file/d/1q1vErbhkvVOfW4EdFb938JlBpu_f_TdI/view?usp=sharing)

## 🚀 Local Development

### Prerequisites
- Node.js 18+
- MongoDB (local or MongoDB Atlas free tier)

### 1. Clone & install
```bash
git clone <your-repo-url> agriserve-mern
cd agriserve-mern

cd server && npm install
cd ../client && npm install
```

### 2. Configure environment

Edit `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/agriserve   # or MongoDB Atlas URI
JWT_SECRET=agriserve_super_secret_2024
CLIENT_URL=http://localhost:5173
```

### 3. Run dev servers
```bash
# Terminal 1 — Backend (port 5000)
cd server && npm run dev

# Terminal 2 — Frontend (port 5173)
cd client && npm run dev
```

Open **http://localhost:5173**

## 🔌 API Endpoints

| Method | Route | Auth | Description |
|--------|-------|:---:|-------------|
| POST | `/api/auth/register` | — | Register new user |
| POST | `/api/auth/login` | — | Login |
| GET | `/api/auth/me` | ✅ | Current user |
| GET | `/api/providers` | — | List providers (filter: category, search) |
| GET | `/api/providers/:id` | — | Single provider |
| GET | `/api/bookings` | ✅ | User's bookings |
| POST | `/api/bookings` | ✅ | Create booking |
| PATCH | `/api/bookings/:id/cancel` | ✅ | Cancel booking |
| DELETE | `/api/bookings/:id` | ✅ | Delete booking |
| GET | `/api/transport` | — | Available vehicles |
| GET | `/api/services/stats` | ✅ | Dashboard stats |
| GET | `/api/services/ai-tips` | — | AI recommendations |
| POST | `/api/services/ai-chat` | ✅ | AI chat response |

## ☁️ Deployment (Free Tier)

<details>
<summary><b>Step 1 — MongoDB Atlas (free database)</b></summary>

1. Sign up at [mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register)
2. Create a free cluster (M0 — always free)
3. Create a database user & get your connection string:
   ```
   mongodb+srv://<user>:<pass>@cluster0.xxxxx.mongodb.net/agriserve
   ```
</details>

<details>
<summary><b>Step 2 — Backend on Render.com (free)</b></summary>

1. Push code to GitHub
2. Go to [render.com](https://render.com) → **New Web Service**
3. Connect your GitHub repo
4. Root Directory: `server`
5. Build Command: `npm install`
6. Start Command: `npm start`
7. Add environment variables:
   - `MONGO_URI` → your Atlas URI
   - `JWT_SECRET` → any random string
   - `CLIENT_URL` → your Netlify URL (after Step 3)
8. Deploy → copy your Render URL, e.g. `https://agriserve-api.onrender.com`
</details>

<details>
<summary><b>Step 3 — Frontend on Netlify (free)</b></summary>

1. Go to [app.netlify.com](https://app.netlify.com) → **New site from Git**
2. Connect GitHub → select repo
3. Base directory: `client`
4. Build command: `npm run build`
5. Publish directory: `client/dist`
6. Add environment variable:
   - `VITE_API_URL` → your Render backend URL
7. Deploy!

> `client/src/api.js` already reads `import.meta.env.VITE_API_URL` automatically, so no code changes are needed for production.
</details>

---

<p align="center"><i>Built for smarter, more connected farming.</i></p>
