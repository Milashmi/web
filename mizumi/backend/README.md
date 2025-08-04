# Mizumi Beauty Store Backend

This is the backend API for the Mizumi Online Beauty Products Store, built with Node.js, Express, MySQL, and Sequelize.

## Features
- Secure authentication (JWT, bcrypt)
- Role-based access (admin, customer)
- Product management (CRUD, image upload)
- Cart and order management
- Payment (COD, dummy online)
- Admin dashboard (users, orders, payments)
- Pagination and search for products
- Multer for image uploads
- .env for configuration

## Setup

1. **Install dependencies:**
   ```sh
   npm install
   ```

2. **Configure environment variables:**
   Create a `.env` file in the backend root:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=yourpassword
   DB_NAME=mizumi_db
   DB_PORT=3306
   JWT_SECRET=your_jwt_secret
   PORT=5000
   ```

3. **Create the database:**
   ```sql
   CREATE DATABASE mizumi_db;
   ```

4. **Run the backend:**
   ```sh
   npm run dev
   ```
   or
   ```sh
   node server.js
   ```

## API Endpoints
- `/api/auth` - Register, login
- `/api/products` - Product CRUD, list, search
- `/api/cart` - Cart management
- `/api/orders` - Place/view orders
- `/api/admin` - Admin dashboard

## Notes
- Images are uploaded to `/uploads` and served at `/uploads/<filename>`
- All protected routes require JWT in the `Authorization` header
- See controllers/routes for more details 