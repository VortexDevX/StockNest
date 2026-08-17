# StockNest | Modern Inventory & Product Management System

<p align="center">
  <img src="client/public/logo.png" alt="StockNest Logo" width="120" style="border-radius: 20px; box-shadow: 0 4px 20px rgba(0,0,0,0.15);" />
</p>

<p align="center">
  A clean, modern, and responsive MERN stack inventory management application with real-time stock adjustment, live analytics, and seamless theme support.
</p>

---

## Key Features

- **Quick Stock Stepper (`+` / `−`)**: One-click stock increment/decrement directly on product cards with optimistic UI updates and live database synchronization.
- **Dynamic KPI Dashboard**: Real-time aggregation analysis tracking **Total Products**, **Total Units**, **Total Inventory Value (₹)**, **Low Stock items (≤5)**, and **Out of Stock items (0)**.
- **Modern SVG Icons**: Powered by [`lucide-react`](https://lucide.dev/) for crisp, scalable icons across navigation, cards, form controls, and feedback toasts.
- **9 Products Per Page Pagination**: Responsive 3×3 grid layout with page navigation and loading skeleton placeholders.
- **Live Image Preview**: Real-time image validation and preview card when adding or editing products.
- **Smart Search & Filters**: Search products by name with an instant clear button (`✕`), filter by category, sort by price/stock/name/newest, and one-click filter reset (`RotateCcw`).
- **Dark & Light Mode**: Built-in theme switcher with persistent local storage preferences.
- **Secure Authentication**: JWT-based login and registration with private per-user product catalogs and password visibility toggling (`Eye` / `EyeOff`).

---

## Tech Stack

| Component | Technologies & Libraries |
| :--- | :--- |
| **Frontend** | React 18, Vite 6, React Router v7, Lucide React, Axios, Vanilla CSS |
| **Backend** | Node.js, Express.js, JSON Web Tokens (JWT), Bcrypt.js |
| **Database** | MongoDB, Mongoose (with aggregation pipelines) |

---

## Project Structure

```text
StockNest/
├── client/                     # React + Vite frontend
│   ├── public/
│   │   ├── logo.png            # Official StockNest brand logo
│   │   └── favicon.png         # Tab favicon
│   └── src/
│       ├── components/         # Navbar, ProductCard, Pagination, Toast
│       ├── pages/              # ProductList, ProductForm, AuthPage
│       ├── api.js              # Axios client with JWT interceptor
│       ├── index.css           # Core typography, tokens & component styles
│       └── enhancements.css    # KPI cards, auth, toasts & dark mode theme
├── server/                     # Express + MongoDB backend
│   ├── config/                 # Database connection (Mongoose)
│   ├── controllers/            # Product CRUD & Aggregation controllers
│   ├── middleware/             # JWT authentication middleware
│   ├── models/                 # Product & User Mongoose models
│   ├── routes/                 # Express API routes
│   └── server.js               # Application entry point
└── package.json                # Project-wide script orchestrator
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer recommended)
- [MongoDB](https://www.mongodb.com/) (running locally on port 27017 or a MongoDB Atlas URI)

### Installation & Run

1. **Install all dependencies** (both server and client):
   ```bash
   npm run install-all
   ```

2. **Configure Environment Variables**:
   Create a `server/.env` file with your configuration:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/stocknest
   JWT_SECRET=your_super_secret_jwt_key_here
   ```

3. **Start the Application**:
   - Start the backend server (runs on `http://localhost:5000`):
     ```bash
     npm run server
     ```
   - Start the frontend client in a separate terminal (runs on `http://localhost:5173`):
     ```bash
     npm run client
     ```

---

## API Endpoints

### Products (`/api/products`) — *Protected by JWT*

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/products` | Get paginated products with aggregate analysis (`page`, `limit=9`, `search`, `category`, `sort`) |
| `GET` | `/api/products/:id` | Fetch details of a single product |
| `POST` | `/api/products` | Create a new product in the current user's inventory |
| `PUT` | `/api/products/:id` | Update product details or adjust stock count |
| `DELETE` | `/api/products/:id` | Delete a product from inventory |

### Authentication (`/api/auth`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user with username and password |
| `POST` | `/api/auth/login` | Authenticate user and receive a 7-day JWT token |

---

## Useful Scripts

| Command | Purpose |
| :--- | :--- |
| `npm run install-all` | Install all dependencies for both client and server |
| `npm run server` | Start the backend development server with Nodemon |
| `npm run client` | Start the Vite frontend development server |
| `npm --prefix client run build` | Build the frontend production bundle |

---

## License

This project is open source and available for learning and portfolio demonstrations.
