# FastAPI + React Integration - Quick Start Guide

## 📋 Prerequisites
- Python 3.8+ installed
- Node.js & npm installed
- PostgreSQL running (configured in `database.py`)
- Database `akashraajputh` exists with proper credentials

## 🚀 Getting Started

### Step 1: Start Backend (FastAPI)
```bash
cd e:\fast_api_demo

# Activate virtual environment (if using one)
# myenv\Scripts\activate

# Start the server
python main.py
```
✅ Backend runs on **http://localhost:8000**

You should see:
```
Uvicorn running on http://127.0.0.1:8000
```

### Step 2: Start Frontend (React)
Open a **new terminal** window:
```bash
cd e:\fast_api_demo\frontend

# Install dependencies (first time only)
npm install

# Start development server
npm start
```
✅ Frontend opens on **http://localhost:3000**

## ✨ Features

### Add Product
1. Fill in the form (ID, Name, Description, Price, Quantity)
2. Click "Add" button
3. Product saved to database and appears in table

### Edit Product
1. Click "Edit" button next to any product
2. Form populates with current values
3. Modify the values
4. Click "Update" button
5. Changes saved to database

### Delete Product
1. Click "Delete" button next to any product
2. Confirm deletion in dialog
3. Product removed from database

### Search Products
- Type in the search box at top
- Filters by ID, Name, or Description in real-time

## 🔧 API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/products` | Fetch all products |
| GET | `/api/products/{id}` | Fetch single product |
| POST | `/api/products` | Create new product |
| PUT | `/api/products/{id}` | Update product |
| DELETE | `/api/products/{id}` | Delete product |

## 🐛 Troubleshooting

### "Failed to fetch products"
- Check if backend is running on port 8000
- Check browser console for CORS errors
- Verify PostgreSQL database connection

### "Product not found" when updating
- Make sure product ID hasn't changed
- Product may have been deleted

### Form not sending data
- Check browser Network tab in Dev Tools
- Verify all required fields are filled
- Look for error messages in UI

## 📁 File Structure
```
e:\fast_api_demo\
├── main.py                 # FastAPI app with endpoints
├── models.py              # Pydantic models
├── database.py            # Database configuration
├── database_model.py      # SQLAlchemy models
├── frontend/
│   ├── package.json       # React dependencies
│   └── src/
│       ├── App.js         # Main React component
│       ├── App.css        # Styling
│       └── index.js       # React entry point
└── START_HERE.md          # This file
```

## 🎯 What Was Changed

### Backend (`main.py`)
- ✅ Added CORS middleware for frontend communication
- ✅ Changed routes to `/api/products` prefix
- ✅ Fixed parameter handling (path params instead of query)
- ✅ Improved response handling

### Frontend (`App.js`)
- ✅ Added real API calls for all operations
- ✅ Implemented full CRUD functionality
- ✅ Added Edit/Update feature
- ✅ Added loading states and error handling
- ✅ Added field name mapping for backend compatibility

### Frontend (`package.json`)
- ✅ Fixed syntax error (missing comma)

## ✅ Testing Checklist

- [ ] Backend starts without errors
- [ ] Frontend loads on http://localhost:3000
- [ ] Initial product list loads from database
- [ ] Can add a new product
- [ ] New product appears in table immediately
- [ ] Can edit a product
- [ ] Updated values persist after edit
- [ ] Can delete a product
- [ ] Deleted product removed from table and database
- [ ] Search filters work correctly
- [ ] Error messages display on failures
- [ ] Loading indicators show during API calls

## 📝 Example Usage

```javascript
// Frontend makes this request:
POST http://localhost:8000/api/products
{
  "id": 10,
  "name": "Tablet",
  "discription": "10 inch tablet",
  "price": 299.99,
  "quantity": 75
}

// Backend stores in database and returns:
{
  "id": 10,
  "name": "Tablet",
  "discription": "10 inch tablet",
  "price": 299.99,
  "quantity": 75
}
```

## 🤝 Common Issues & Solutions

**Issue**: Frontend shows "Loading..." forever
- Solution: Check backend is running and accessible
- Run: `curl http://localhost:8000/`

**Issue**: 503 Service Unavailable
- Solution: PostgreSQL connection failed
- Check database credentials in `database.py`

**Issue**: "Cannot find module 'react'"
- Solution: Install dependencies
- Run: `npm install`

---

🎉 **Everything is now connected! Your frontend and backend are communicating.**

For more details, see `INTEGRATION_SUMMARY.md`
