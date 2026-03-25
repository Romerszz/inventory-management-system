# 🚀 Quick Reference Card

## Start Application
```bash
npm run dev
```
**Access:** http://localhost:5173

## Demo Accounts

### 👨‍💼 Admin
```
Username: admin
Password: admin123
```
**Can:** Everything (Add, Edit, Delete, View)

### 👤 Customer
```
Username: customer
Password: customer123
```
**Can:** View only (Products, Categories, Dashboard)

## Key Features by Role

### Admin Access ✅
- ✅ Full Dashboard
- ✅ Add/Edit/Delete Products
- ✅ Adjust Stock Levels
- ✅ Manage Categories
- ✅ Manage Suppliers
- ✅ View Transactions
- ✅ All Statistics

### Customer Access 👁️
- ✅ View Dashboard
- ✅ Browse Products
- ✅ View Categories
- ✅ Search & Filter
- ❌ No Modifications
- ❌ No Suppliers
- ❌ No Transactions

## Quick Actions

### Admin Workflow
1. Login → Dashboard
2. Products → + Add Product
3. Fill form → Save
4. Adjust Stock → Select type → Confirm
5. Manage Categories/Suppliers
6. View Transactions

### Customer Workflow
1. Login → Dashboard
2. Browse Products
3. Search/Filter
4. View Details
5. Check Stock Levels

## File Structure
```
src/client/
├── pages/
│   ├── Login.jsx          ← Login page
│   ├── Dashboard.jsx      ← Main dashboard
│   ├── Products.jsx       ← Products (role-based)
│   ├── Categories.jsx     ← Categories (role-based)
│   ├── Suppliers.jsx      ← Admin only
│   └── Transactions.jsx   ← Admin only
├── context/
│   ├── AuthContext.jsx    ← Authentication
│   └── ToastCotext.jsx    ← Notifications
└── components/
    └── Sidebar.jsx        ← Navigation
```

## Tech Stack
- **Frontend:** React 18 + Vite
- **Backend:** Express + SQLite3
- **Auth:** Context API + localStorage
- **UI:** Custom CSS with gradients

## Color Codes
- **Primary:** #667eea → #764ba2 (Purple gradient)
- **Admin:** #f5576c (Pink)
- **Customer:** #00f2fe (Cyan)
- **Success:** #34c98a
- **Warning:** #f5a623
- **Danger:** #f25757

## Common Issues

### Can't Login?
- Check username/password (case-sensitive)
- Use quick login buttons
- Clear browser cache

### Page Not Loading?
- Check if server is running
- Verify port 5173 is free
- Check console for errors

### Database Issues?
- Delete `database/inventory.db`
- Restart server (auto-recreates)

## Documentation Files
- `README.md` - Main documentation
- `DOCUMENTATION.md` - Complete guide
- `UPGRADE_COMPLETE.md` - What's new
- `QUICKSTART.md` - Setup guide
- `SETUP_COMPLETE.md` - Technical details

## Support
- Check console for errors
- Review documentation files
- Test with demo accounts
- Verify role permissions

---

**Version:** 2.0.0  
**Status:** ✅ Production Ready  
**Last Updated:** 2024
