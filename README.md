# InvTrack - Professional Inventory Management System

A modern, role-based inventory management system with professional UI/UX design.

## ✨ Features

### Authentication & Authorization
- **Secure Login** - Professional login page with role-based access
- **Admin Role** - Full system access with CRUD operations
- **Customer Role** - Read-only access to view inventory
- **Session Management** - Persistent login with localStorage

### Core Functionality
- **Dashboard** - Real-time inventory statistics and analytics
- **Products** - Complete product lifecycle management
- **Categories** - Organize products by category
- **Suppliers** - Manage supplier relationships (Admin only)
- **Transactions** - Track all stock movements (Admin only)

### Professional UI/UX
- Modern gradient design with smooth animations
- Responsive layout for all screen sizes
- Dark mode support
- Role-based navigation menus
- Toast notifications
- Professional color scheme

## 🔐 Demo Accounts

### Admin Account
- **Username:** `admin`
- **Password:** `admin123`
- **Access:** Full system access

### Customer Account
- **Username:** `customer`
- **Password:** `customer123`
- **Access:** View-only access

## Tech Stack

**Frontend:**
- React 18
- React Router
- Recharts (for data visualization)
- Vite (build tool)

**Backend:**
- Node.js + Express
- SQLite3 (with prebuilt binaries for Windows)
- CORS enabled

## Setup Instructions

### Prerequisites
- Node.js 16+ installed

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server (runs both client and server):
```bash
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api

### Build for Production

```bash
npm run build
```

## Project Structure

```
inv-sys/
├── src/
│   ├── main.jsx          # Entry point
│   ├── client/           # React frontend
│   │   ├── components/   # Reusable components
│   │   ├── context/      # React context providers
│   │   ├── pages/        # Page components
│   │   ├── api.js        # API client
│   │   └── utils.js      # Utility functions
│   └── css/
│       └── styles.css    # Global styles
├── server/
│   ├── config/           # Database configuration
│   ├── controllers/      # Route controllers
│   ├── routes/           # API routes
│   └── server.js         # Express server
└── database/
    └── inventory.db      # SQLite database (auto-generated)
```

## API Endpoints

### Products
- `GET /api/products` - Get all products (with filters)
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `POST /api/products/:id/stock` - Adjust stock

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Suppliers
- `GET /api/suppliers` - Get all suppliers
- `POST /api/suppliers` - Create supplier
- `PUT /api/suppliers/:id` - Update supplier
- `DELETE /api/suppliers/:id` - Delete supplier

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics
- `GET /api/dashboard/transactions` - Get recent transactions

## Database Schema

The system uses SQLite with the following tables:
- `products` - Product information and stock levels
- `categories` - Product categories
- `suppliers` - Supplier information
- `transactions` - Stock movement history

## Development

- Frontend runs on port 5173 (Vite dev server)
- Backend runs on port 5000 (Express)
- Database auto-initializes with sample data on first run

## Sample Data

The system comes pre-loaded with:
- 4 Categories (Electronics, Office Supplies, Furniture, Raw Materials)
- 3 Suppliers (TechCorp Inc., OfficeWorld PH, FurniPro Manila)
- 6 Sample Products with stock levels

## License

MIT
