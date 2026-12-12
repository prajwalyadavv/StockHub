# StockHub — Full-Stack Stock Trading Platform

StockHub is a full-stack MERN stock trading and portfolio simulation platform inspired by Zerodha and Zerodha Kite. Built strictly for **educational purposes**, it demonstrates a multi-app architecture combining a public landing & authentication app (`frontend`), a REST API & authentication server (`backend`), and an interactive trading dashboard (`dashboard`).

> **Disclaimer:** StockHub is an educational project for simulating stock orders and portfolio tracking. No real money, live brokerage execution, or financial advice is involved.

---

## Live Deployments

| Service | Platform | Live URL |
| :--- | :--- | :--- |
| **Landing & Auth (`frontend`)** | Vercel | https://stockhub-trading.vercel.app |
| **Trading Terminal (`dashboard`)** | Vercel | https://stockhub-dashboard.vercel.app |
| **REST API (`backend`)** | Render | https://stockhub-9pjy.onrender.com/health |

> **Note:** The backend runs on Render's free tier and may take ~30–50 seconds to wake up on the first request after inactivity. You can check backend status anytime at `/health`.

---

## Architecture & User Flow

```mermaid
flowchart LR
    U["User Browser"] -->|"/signup or /login"| FE["Frontend (Vite + React)"]
    FE -->|"POST /signup or /login (JWT Cookie)"| BE["Backend API (Express.js)"]
    BE -->|"Read / Write"| DB[("MongoDB Atlas")]
    FE -->|"Redirect on Auth Success"| DA["Dashboard (Vite + React)"]
    DA -->|"POST / (Verify Cookie) & /logout"| BE
    DA -->|"GET /allOrders, /allHoldings, /allPositions & POST /newOrder"| BE
```

1. Visitors land on **`frontend`**, explore product/pricing/about/support pages, and create an account or log in.
2. **`backend`** hashes passwords with `bcryptjs`, stores users in MongoDB, issues a signed JWT in a browser cookie (`token`), and returns session status.
3. Upon successful signup or login, **`frontend`** redirects the user to **`dashboard`**.
4. **`dashboard`** verifies the session cookie via `POST /`, displays the user's name in **Summary** and the top-right **Menu** dropdown, lets users place **Buy** and **Sell** orders from the **Watchlist**, syncs **Orders** and **Holdings** in MongoDB, and redirects back to **`frontend`** on logout.

---

## Key Features

### Frontend (`frontend/`)
- Responsive multi-page landing experience (**Home**, **About**, **Product**, **Pricing**, **Support**) with a sticky **Navbar** and **Poppins** typography.
- Clean **Signup** and **Login** pages with shared layout, Login/Sign up tab switcher, password visibility toggle, client-side validation, and `react-toastify` notifications.
- Centralized environment configuration (`src/config.js` and `src/api.js`) with automatic redirect to the Dashboard on successful authentication.

### Trading Dashboard (`dashboard/`)
- **Watchlist & Order Modal**: Hover actions on watchlist stocks to open the reusable **Buy / Sell** order popup pre-filled with the stock's price and live estimated value.
- **Orders**: Fetches live orders from MongoDB sorted newest-first, updates automatically after every trade, and falls back to the empty state when no orders exist.
- **Holdings**: Displays fetched holdings, weighted average cost updates on `BUY`, quantity reduction/removal on `SELL`, dynamic **Total Investment**, **Current Value**, and **P&L** summary cards, plus a **Vertical Bar Chart**.
- **Positions**: Displays active positions fetched from MongoDB.
- **Data Visualization**: Interactive **Vertical Bar Chart** (`Holdings`) and **Doughnut Chart** (`WatchList`) powered by Chart.js.
- **Profile Dropdown & Logout**: Displays the authenticated user's initials, username, and email in the top-right menu with one-click logout back to `frontend`.

### Backend (`backend/`)
- **Authentication & Authorization**: `bcryptjs` password hashing, `jsonwebtoken` (JWT) token generation, `cookie-parser`, and cross-origin HTTPS cookie handling (`sameSite: "none"`, `secure: true` in production behind Render's proxy).
- **Order & Portfolio Sync**: `POST /newOrder` validates order inputs, checks holding ownership before `SELL` orders, merges `BUY` quantities using weighted average price, and records every trade in `OrdersModel`.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend (`frontend/`)** | React 19, Vite, React Router DOM, Bootstrap 5, Font Awesome, Axios, React Toastify, React Cookie |
| **Dashboard (`dashboard/`)** | React 19, Vite, React Router DOM, Material UI (`@mui/material`, `@mui/icons-material`), Chart.js, `react-chartjs-2`, Axios |
| **Backend (`backend/`)** | Node.js, Express 5, MongoDB, Mongoose 9, JSON Web Token (`jsonwebtoken`), `bcryptjs`, `cookie-parser`, `cors`, `dotenv` |
| **Deployment** | Render (Backend Web Service), Vercel (Frontend & Dashboard Static Hosting), MongoDB Atlas |

---

## Project Structure

```text
StockHub/
├── backend/
│   ├── Controllers/
│   │   └── AuthController.js       # Signup, Login, Logout handlers
│   ├── Middlewares/
│   │   └── AuthMiddleware.js       # JWT cookie verification (userVerification)
│   ├── Routes/
│   │   └── AuthRoute.js            # Auth routes (/signup, /login, /logout, /)
│   ├── model/
│   │   ├── HoldingsModel.js
│   │   ├── OrdersModel.js
│   │   ├── PositionsModel.js
│   │   └── UserModel.js
│   ├── schemas/
│   │   ├── HoldingsSchema.js
│   │   ├── OrdersSchema.js
│   │   └── PositionsSchema.js
│   ├── util/
│   │   └── SecretToken.js          # JWT signing helper
│   ├── index.js                    # Express server, CORS, and portfolio/order routes
│   └── package.json
├── frontend/
│   ├── public/media/               # Logos, illustrations, and static assets
│   ├── src/
│   │   ├── landing_page/           # Home, About, Product, Pricing, Support, Login, Signup
│   │   ├── api.js                  # Shared Axios instance (withCredentials: true)
│   │   ├── config.js               # VITE_API_URL & VITE_DASHBOARD_URL config
│   │   └── App.jsx                 # Frontend routes
│   ├── vercel.json                 # SPA rewrite rules
│   └── package.json
└── dashboard/
    ├── public/
    ├── src/
    │   ├── components/             # Summary, Orders, Holdings, Positions, Funds, WatchList, Charts, Menu
    │   ├── Data/                   # Watchlist reference data
    │   ├── api.js                  # Shared Axios instance (withCredentials: true)
    │   ├── config.js               # VITE_API_URL & VITE_FRONTEND_URL config
    │   └── App.jsx                 # Dashboard router shell
    ├── vercel.json                 # SPA rewrite rules
    └── package.json
```

---

## Application Routes & API Endpoints

### Frontend Routes (`frontend`)
| Path | Component | Description |
| :--- | :--- | :--- |
| `/` | `HomePage` | Landing page (`Hero`, `Awards`, `Stats`, `Pricing`, `Education`, `OpenAccount`) |
| `/signup` | `Signup` | User registration form |
| `/login` | `Login` | User login form |
| `/about` | `AboutPage` | Project overview & creator profile |
| `/product` | `ProductPage` | Platform products & ecosystem showcase |
| `/pricing` | `PricingPage` | Brokerage & charges breakdown |
| `/support` | `SupportPage` | Support topics & ticket UI |
| `*` | `NotFound` | 404 fallback page |

### Dashboard Routes (`dashboard`)
| Path | Component | Description |
| :--- | :--- | :--- |
| `/` | `Summary` | Personalized greeting (`Hi, <username>!`), equity & holdings overview |
| `/orders` | `Orders` | Live order history (`BUY` / `SELL`) with empty-state fallback |
| `/holdings` | `Holdings` | Portfolio table, dynamic P&L totals, and `VerticalGraph` chart |
| `/positions` | `Positions` | Active positions table |
| `/funds` | `Funds` | Margin & funds summary UI |
| `/apps` | `Apps` | Connected apps view |

### Backend API Endpoints (`backend`)
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/health` | Health check (`{ ok: true }`) |
| `POST` | `/signup` | Registers a user, hashes password, sets JWT `token` cookie |
| `POST` | `/login` | Authenticates user credentials and sets JWT `token` cookie |
| `POST` | `/logout` | Clears the `token` cookie |
| `POST` | `/` | Verifies JWT cookie and returns `{ status, user: { username, email } }` |
| `GET` | `/allHoldings` | Returns all holdings from MongoDB |
| `GET` | `/allPositions` | Returns all positions from MongoDB |
| `GET` | `/allOrders` | Returns all orders sorted newest-first (`_id: -1`) |
| `POST` | `/newOrder` | Validates and saves a `BUY`/`SELL` order and updates `Holdings` |

---

## Database Models (MongoDB / Mongoose)

- **`User`** (`UserModel.js`): `email` (unique, required), `username` (required), `password` (bcrypt-hashed via `pre("save")` hook), `createdAt`
- **`Holdings`** (`HoldingsModel.js`): `name`, `qty`, `avg`, `price`, `net`, `day`
- **`Positions`** (`PositionsModel.js`): `product`, `name`, `qty`, `avg`, `price`, `net`, `day`, `isLoss`
- **`Orders`** (`OrdersModel.js`): `name`, `qty`, `price`, `mode` (`"BUY"` / `"SELL"`)

---

## Local Development Setup

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB Atlas connection string

### 1. Clone the repository
```bash
git clone https://github.com/prajwalyadavv/StockHub.git
cd StockHub
```

### 2. Configure Environment Variables
Create `.env` files in each folder (ignored by Git):

**`backend/.env`**
```env
PORT=3002
MONGO_URL=your_mongodb_connection_string
TOKEN_KEY=your_jwt_secret_key
FRONTEND_URL=http://localhost:5173
DASHBOARD_URL=http://localhost:5174
NODE_ENV=development
```

**`frontend/.env`**
```env
VITE_API_URL=http://localhost:3002
VITE_DASHBOARD_URL=http://localhost:5174
```

**`dashboard/.env`**
```env
VITE_API_URL=http://localhost:3002
VITE_FRONTEND_URL=http://localhost:5173
```

### 3. Install Dependencies & Run All 3 Services
Open three terminals:

**Terminal 1 — Backend (`http://localhost:3002`)**
```bash
cd backend
npm install
npm run dev
```

**Terminal 2 — Frontend (`http://localhost:5173`)**
```bash
cd frontend
npm install
npm run dev
```

**Terminal 3 — Dashboard (`http://localhost:5174`)**
```bash
cd dashboard
npm install
npm run dev
```

---

## Deployment Overview (Render + Vercel)

- **Backend on Render**: Root Directory `backend`, Build `npm install`, Start `npm start` (`node index.js`). Set `MONGO_URL`, `TOKEN_KEY`, `FRONTEND_URL`, `DASHBOARD_URL`, and `NODE_ENV=production`. Allow `0.0.0.0/0` in MongoDB Atlas Network Access.
- **Frontend on Vercel**: Root Directory `frontend`, Framework `Vite`. Set `VITE_API_URL` and `VITE_DASHBOARD_URL`.
- **Dashboard on Vercel**: Root Directory `dashboard`, Framework `Vite`. Set `VITE_API_URL` and `VITE_FRONTEND_URL`.

---

## Author

**Prajwal Yadav**
- GitHub: [@prajwalyadavv](https://github.com/prajwalyadavv)
