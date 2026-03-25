# InvTrack - Professional Inventory Management System

## 🎯 Overview

A professional, role-based inventory management system with modern UI/UX design, featuring admin and customer access levels.

## ✨ Key Features

### Authentication & Authorization
- **Login System** - Secure authentication with role-based access
- **Admin Role** - Full access to all features (CRUD operations)
- **Customer Role** - Read-only access to view inventory

### Core Functionality
- **Dashboard** - Real-time inventory statistics and analytics
- **Products Management** - Complete product lifecycle management
- **Categories** - Organize products efficiently
- **Suppliers** - Manage supplier relationships (Admin only)
- **Transactions** - Track all stock movements (Admin only)

### Professional UI/UX
- Modern gradient design with smooth animations
- Responsive layout for all screen sizes
- Dark mode support
- Intuitive navigation with role-based menus
- Toast notifications for user feedback
- Loading states and empty states
- Professional color scheme and typography

## 🔐 Demo Accounts

### Admin Account
- **Username:** `admin`
- **Password:** `admin123`
- **Access:** Full system access with CRUD operations

### Customer Account
- **Username:** `customer`
- **Password:** `customer123`
- **Access:** View-only access to products and categories

## 🚀 Quick Start

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Access the Application

- **URL:** http://localhost:5173
- **Login:** Use demo accounts above
- **API:** http://localhost:5000/api

## 📱 User Interface

### Login Page
- Professional gradient background
- Quick login buttons for demo accounts
- Responsive design
- Smooth animations

### Dashboard
- **Admin View:**
  - Total products, low stock alerts, inventory value
  - Category breakdown chart
  - Low stock alerts with details
  - Recent transactions log

- **Customer View:**
  - Product statistics
  - Category breakdown
  - Low stock information
  - No transaction access

### Products Page
- **Admin:**
  - Add/Edit/Delete products
  - Adjust stock levels (In/Out/Adjustment)
  - Search and filter functionality
  - Full product management

- **Customer:**
  - View all products
  - Search and filter
  - View stock levels and prices
  - No modification access

### Categories Page
- **Admin:**
  - Create/Edit/Delete categories
  - View product count per category
  - Color-coded category cards

- **Customer:**
  - View all categories
  - See product counts
  - No modification access

### Suppliers Page (Admin Only)
- Manage supplier information
- Contact details
- Product associations
- Full CRUD operations

### Transactions Page (Admin Only)
- Complete stock movement history
- Filter by transaction type
- View product details
- Transaction notes

## 🎨 Design Features

### Color Scheme
- **Primary:** Purple gradient (#667eea to #764ba2)
- **Success:** Green (#34c98a)
- **Warning:** Orange (#f5a623)
- **Danger:** Red (#f25757)
- **Accent:** Blue (#4f8ef7)

### Typography
- **Headings:** System fonts with proper hierarchy
- **Body:** Clean, readable sans-serif
- **Monospace:** For SKUs and codes

### Components
- **Cards:** Elevated with subtle shadows
- **Buttons:** Multiple variants (primary, ghost, danger)
- **Badges:** Color-coded status indicators
- **Modals:** Centered with backdrop blur
- **Tables:** Responsive with hover states
- **Forms:** Clean inputs with validation

## 🔒 Security Features

- Role-based access control (RBAC)
- Protected routes
- Session persistence with localStorage
- Automatic logout functionality
- Input validation
- SQL injection prevention

## 📊 Technical Stack

### Frontend
- **React 18.3.1** - UI library
- **React Router 6.22.1** - Navigation
- **Recharts 2.12.2** - Data visualization
- **Vite 5.1.4** - Build tool

### Backend
- **Express 4.18.2** - Web framework
- **SQLite3 5.1.7** - Database
- **CORS** - Cross-origin support
- **Nodemon** - Development server

## 📁 Project Structure

```
inv-sys/
├── src/
│   ├── main.jsx                    # Entry point
│   ├── client/
│   │   ├── components/
│   │   │   └── Sidebar.jsx        # Navigation with user info
│   │   ├── context/
│   │   │   ├── AuthContext.jsx    # Authentication state
│   │   │   └── ToastCotext.jsx    # Notifications
│   │   ├── pages/
│   │   │   ├── Login.jsx          # Login page
│   │   │   ├── Dashboard.jsx      # Main dashboard
│   │   │   ├── Products.jsx       # Products management
│   │   │   ├── Categories.jsx     # Categories management
│   │   │   ├── Suppliers.jsx      # Suppliers (admin only)
│   │   │   └── Transactions.jsx   # Transactions (admin only)
│   │   ├── api.js                 # API client
│   │   ├── useAuth.js             # Auth hook
│   │   ├── useToast.js            # Toast hook
│   │   ├── utils.js               # Helper functions
│   │   └── App.jsx                # Main app with routing
│   └── css/
│       └── styles.css             # Global styles
├── server/
│   ├── config/
│   │   └── db.js                  # Database setup
│   ├── controllers/               # Business logic
│   ├── routes/                    # API routes
│   └── server.js                  # Express server
└── database/
    └── inventory.db               # SQLite database
```

## 🔄 User Workflows

### Admin Workflow
1. Login with admin credentials
2. View dashboard with full statistics
3. Manage products (add, edit, delete, adjust stock)
4. Organize categories
5. Manage suppliers
6. Review transaction history
7. Logout

### Customer Workflow
1. Login with customer credentials
2. View dashboard statistics
3. Browse products and categories
4. Search and filter inventory
5. View stock levels and prices
6. Logout

## 🛠️ Development

### Adding New Features
1. Create component in `src/client/pages/`
2. Add route in `App.jsx`
3. Add navigation item in `Sidebar.jsx`
4. Implement API endpoint in `server/`
5. Add controller logic
6. Test with both roles

### Customization
- **Colors:** Edit CSS variables in `styles.css`
- **Logo:** Update gradient in Sidebar and Login
- **Users:** Modify `USERS` array in `AuthContext.jsx`
- **Permissions:** Adjust role checks in components

## 📈 Future Enhancements

- [ ] Database-backed user authentication
- [ ] Password encryption (bcrypt)
- [ ] JWT tokens for API security
- [ ] User management page
- [ ] Activity logs
- [ ] Export reports (PDF/Excel)
- [ ] Email notifications
- [ ] Barcode scanning
- [ ] Product images
- [ ] Multi-warehouse support
- [ ] Advanced analytics
- [ ] Mobile app

## 🎓 Educational Value

### 3rd Year BSIT Level Features
✅ Full-stack architecture
✅ Authentication & authorization
✅ Role-based access control
✅ RESTful API design
✅ Database relationships
✅ React hooks and context
✅ Protected routes
✅ Professional UI/UX
✅ State management
✅ Form validation
✅ Error handling
✅ Responsive design

## 📝 License

MIT License - Free to use for educational and commercial purposes

## 👥 Credits

Developed as a professional inventory management system demonstrating modern web development practices suitable for 3rd year BSIT students.

---

**Version:** 2.0.0  
**Last Updated:** 2024  
**Status:** Production Ready with Authentication
