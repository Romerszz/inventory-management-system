# 🚀 Quick Start Guide

## Installation & Setup (2 minutes)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start the Application
```bash
npm run dev
```

That's it! The application will:
- Start the backend server on http://localhost:5000
- Start the frontend on http://localhost:5173
- Auto-create the database with sample data
- Open your browser automatically

## First Time Usage

### Sample Data Included
The system comes pre-loaded with:
- 4 Categories (Electronics, Office Supplies, Furniture, Raw Materials)
- 3 Suppliers (TechCorp Inc., OfficeWorld PH, FurniPro Manila)
- 6 Sample Products with stock levels

### Try These Features

1. **Dashboard** (/)
   - View inventory statistics
   - Check low stock alerts
   - See recent transactions
   - View category breakdown chart

2. **Products** (/products)
   - Click "+ Add Product" to create new items
   - Use search to find products by name or SKU
   - Filter by category or low stock
   - Click "≈" to adjust stock levels
   - Click "✎" to edit product details
   - Click "✕" to delete products

3. **Categories** (/categories)
   - Click "+ New Category" to add categories
   - Edit or delete existing categories
   - See product count per category

4. **Suppliers** (/suppliers)
   - Click "+ Add Supplier" to register new suppliers
   - View contact information
   - Click email/phone to contact directly
   - Edit or delete supplier records

5. **Transactions** (/transactions)
   - View complete stock movement history
   - Filter by transaction type (In/Out/Adjustment)
   - See which products were affected

## Common Operations

### Adding a New Product
1. Go to Products page
2. Click "+ Add Product"
3. Fill in required fields (Name, SKU)
4. Select category and supplier (optional)
5. Set initial quantity and minimum stock level
6. Click "Add Product"

### Adjusting Stock
1. Go to Products page
2. Find the product
3. Click "≈" button
4. Choose transaction type:
   - **↑ Stock In** - Receiving new stock
   - **↓ Stock Out** - Selling/using stock
   - **≈ Adjust** - Manual correction
5. Enter quantity and note
6. Click "Confirm"

### Checking Low Stock
1. Go to Dashboard
2. Check "Low Stock Alerts" section
3. Or go to Products and click "⚠ Low Stock Only"

## Troubleshooting

### Port Already in Use
If port 5000 or 5173 is busy:
1. Edit `server/.env` to change PORT
2. Edit `.env.example` to match new API URL
3. Restart with `npm run dev`

### Database Issues
If database gets corrupted:
1. Stop the server
2. Delete `database/inventory.db`
3. Restart - it will recreate with sample data

### Module Not Found
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

## Development Tips

### Hot Reload
- Frontend changes reload automatically
- Backend changes restart automatically (nodemon)

### API Testing
- Backend API: http://localhost:5000/api
- Health check: http://localhost:5000/api/health
- Test endpoints with Postman or curl

### Database Location
- File: `database/inventory.db`
- View with: DB Browser for SQLite or any SQLite client

## Project Structure Quick Reference

```
inv-sys/
├── src/client/          # React frontend code
│   ├── pages/          # Main page components
│   ├── components/     # Reusable components
│   ├── api.js          # API calls
│   └── utils.js        # Helper functions
├── server/             # Express backend
│   ├── config/         # Database setup
│   ├── controllers/    # Business logic
│   └── routes/         # API endpoints
└── database/           # SQLite database
```

## Need Help?

Check these files:
- `README.md` - Full documentation
- `FIXES_SUMMARY.md` - Technical details
- `server/routes/` - API endpoint definitions
- `src/client/pages/` - UI component code

## Production Build

When ready to deploy:
```bash
npm run build
```

Output will be in `dist/` folder.

---

**Happy Coding! 🎉**
