# StockNest

StockNest is a beginner-friendly Product Management System built to demonstrate essential MERN concepts without unnecessary complexity. It is suitable for a college project, portfolio piece, or MERN viva demonstration.

## Features

- Add products with name, price, category, stock, image URL, and description
- View products in responsive product cards
- Edit or delete existing products
- Search products by name
- Filter products by category
- Sort products by newest, name, price, or stock quantity
- Backend-powered pagination (six products per page)
- Inventory summary for product count, total stock, low stock, and out-of-stock items
- Low-stock warning for products with 1–5 units remaining
- Dark-mode toggle that remembers the selected theme
- Basic username/password registration and login with protected product APIs
- Private product collections: each user can access only their own products
- Product validation on both frontend and backend
- Out-of-stock display and image fallback placeholder
- Seed script with 10 realistic demo products and matching product photos

## Tech Stack

| Part     | Technology                            |
| -------- | ------------------------------------- |
| Frontend | React, Vite, Axios, React Router, CSS |
| Backend  | Node.js, Express.js                   |
| Database | MongoDB, Mongoose                     |

## Project Structure

```text
StockNest/
├── client/                 # React + Vite frontend
│   └── src/
│       ├── components/     # Navbar, product card, pagination
│       └── pages/          # Product list and add/edit form
├── server/                 # Express + MongoDB backend
│   ├── config/             # Database connection
│   ├── controllers/        # Product CRUD logic
│   ├── models/             # Mongoose Product model
│   ├── routes/             # API routes
│   └── seedProducts.js     # Dummy product data
└── package.json
```

## Prerequisites

Install these before starting:

- [Node.js](https://nodejs.org/)
- MongoDB Community Server running locally, or a MongoDB Atlas account

## Installation

1. Install all project packages from the project root:

   ```bash
   npm run install-all
   ```

2. Create `server/.env` and add your database connection. For local MongoDB:

   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/stocknest
   JWT_SECRET=choose_a_long_random_secret
   ```

   For MongoDB Atlas, use the value from `server/.env.example` as a guide.

3. Start the backend in one terminal:

   ```bash
   npm run server
   ```

4. Start the frontend in a second terminal:

   ```bash
   npm run client
   ```

5. Open the URL printed by Vite—normally `http://localhost:5173`.

## Add Demo Products

With the MongoDB service running, use:

```bash
npm --prefix server run seed
```

The seed command adds 10 products with descriptions, prices, stock values, categories, and matching remote images. It never deletes existing records and safely skips a product if a product with the same name already exists.

It also creates a demo account with all seeded products:

```text
Username: TEST
Password: Test@123
```

New account passwords must be at least 8 characters and include uppercase, lowercase, a number, and a special character.

## API Endpoints

| Method | Endpoint             | Description                                                                        |
| ------ | -------------------- | ---------------------------------------------------------------------------------- |
| GET    | `/api/products`      | Get paginated products; supports `page`, `limit`, `search`, `category`, and `sort` |
| GET    | `/api/products/:id`  | Get one product                                                                    |
| POST   | `/api/products`      | Create a product                                                                   |
| PUT    | `/api/products/:id`  | Update a product                                                                   |
| DELETE | `/api/products/:id`  | Delete a product                                                                   |
| POST   | `/api/auth/register` | Create an account with a username and password                                     |
| POST   | `/api/auth/login`    | Log in and receive an access token                                                 |

### Example request body

```json
{
  "name": "Wireless Mouse",
  "price": 799,
  "category": "Electronics",
  "stock": 12,
  "imageUrl": "https://example.com/mouse.jpg",
  "description": "A compact wireless mouse for everyday work."
}
```

## Useful Commands

| Command                         | Purpose                               |
| ------------------------------- | ------------------------------------- |
| `npm run install-all`           | Install frontend and backend packages |
| `npm run server`                | Run the backend with Nodemon          |
| `npm run client`                | Run the Vite frontend                 |
| `npm --prefix server run seed`  | Add demo products                     |
| `npm --prefix client run build` | Create a production frontend build    |

## Future Improvements

Good beginner-to-intermediate additions include product sorting, low-stock warnings, a dashboard with inventory totals, CSV export, dark mode, and later, simple user authentication.

## License

This project is for learning and portfolio use.
