# ShoppyGlobe E-Commerce Backend API

A robust Node.js, Express, and MongoDB backend application managing authentication, product catalogs, and secure cart operations.

## Features
- User Registration & JWT Authentication
- Product catalog retrieval (All items and single item lookups)
- Secured shopping cart operations (Protected by JWT middleware)
- Centralized server error management

## Installation & Setup
1. Clone the repository.
2. Run `npm install` to download dependencies.
3. Set up your cloud MongoDB connection string inside your `.env` file.
4. Launch the application: `npm run dev`

## API Endpoints
- **POST** `/api/register` - User Registration
- **POST** `/api/login` - User Login (Returns JWT)
- **GET** `/api/products` - Get all products
- **GET** `/api/products/:id` - Get specific product details
- **POST** `/api/cart` - Add product to cart (Protected)
- **PUT** `/api/cart/:id` - Update cart item quantity (Protected)
- **DELETE** `/api/cart/:id` - Delete item from cart (Protected)
