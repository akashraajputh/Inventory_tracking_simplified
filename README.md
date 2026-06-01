# FastAPI + React Product Management Application

A fully integrated full-stack application for managing product inventory with a modern React frontend and FastAPI backend.

## 🎯 Overview

This project demonstrates a complete CRUD (Create, Read, Update, Delete) application with:
- **Backend**: FastAPI + SQLAlchemy ORM + PostgreSQL
- **Frontend**: React with real-time UI updates
- **Database**: PostgreSQL for persistent storage
- **Communication**: REST API with CORS support

## 📁 Project Structure

```
fast_api_demo/
├── main.py                    # FastAPI application
├── models.py                  # Pydantic data models
├── database.py               # Database configuration
├── database_model.py         # SQLAlchemy ORM models
├── frontend/                 # React application
│   ├── public/
│   ├── src/
│   │   ├── App.js           # Main React component
│   │   ├── App.css          # Styling
│   │   ├── index.js         # Entry point
│   │   └── index.css        # Global styles
│   ├── package.json         # Dependencies
│   └── package-lock.json
├── START_HERE.md            # Quick start guide
├── INTEGRATION_COMPLETE.md  # Detailed integration info
├── ARCHITECTURE.md          # System architecture
└── README.md               # This file
```

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js and npm
- PostgreSQL running
- Database: `akashraajputh` (configured in `database.py`)

### Backend Setup
```bash
cd e:\fast_api_demo
# Optional: Activate virtual environment
# myenv\Scripts\activate

python main.py
```
Server runs on: **http://localhost:8000**

### Frontend Setup
```bash
cd e:\fast_api_demo\frontend

# First time only
npm install

# Start development server
npm start
```
Application opens on: **http://localhost:3000**

## 📊 Features

### Core CRUD Operations
- ✅ **Create** - Add new products with form validation
- ✅ **Read** - View all products from database
- ✅ **Update** - Edit existing products inline
- ✅ **Delete** - Remove products with confirmation

### Advanced Features
- 🔍 **Search** - Real-time search by ID, name, or description
- 📝 **Edit Mode** - Click edit button to modify products
- ⏳ **Loading States** - Visual feedback during operations
- ⚠️ **Error Handling** - User-friendly error messages
- 🔄 **Auto-refresh** - Table updates after each operation
- 💾 **Persistent Storage** - All data saved to PostgreSQL

## 🔌 API Endpoints

| Method | Endpoint | Purpose | Success Code |
|--------|----------|---------|--------------|
| GET | `/api/products` | Fetch all products | 200 |
| GET | `/api/products/{id}` | Fetch single product | 200 |
| POST | `/api/products` | Create new product | 201 |
| PUT | `/api/products/{id}` | Update product | 200 |
| DELETE | `/api/products/{id}` | Delete product | 200 |

## 📝 Example Usage

### Add Product
```bash
curl -X POST http://localhost:8000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "id": 10,
    "name": "Tablet",
    "discription": "10 inch tablet",
    "price": 299.99,
    "quantity": 50
  }'
```

### Get All Products
```bash
curl http://localhost:8000/api/products
```

### Update Product
```bash
curl -X PUT http://localhost:8000/api/products/10 \
  -H "Content-Type: application/json" \
  -d '{
    "id": 10,
    "name": "Updated Tablet",
    "discription": "Updated description",
    "price": 349.99,
    "quantity": 75
  }'
```

### Delete Product
```bash
curl -X DELETE http://localhost:8000/api/products/10
```

## 🛠️ Technology Stack

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - ORM for database operations
- **Pydantic** - Data validation
- **PostgreSQL** - Relational database
- **uvicorn** - ASGI web server

### Frontend
- **React 19** - UI library
- **React Hooks** - State management
- **Fetch API** - HTTP client
- **CSS3** - Styling with modern features

## 🔒 Security Features

- ✅ CORS configured for allowed origins only
- ✅ SQL Injection protected (SQLAlchemy ORM)
- ✅ Data validation with Pydantic
- ✅ Type-safe operations
- ✅ Environment-based configuration

## 📚 Documentation

- **START_HERE.md** - Beginner's guide to running the project
- **INTEGRATION_COMPLETE.md** - Detailed changes and integration info
- **ARCHITECTURE.md** - System design and request flows
- **VERIFICATION_CHECKLIST.md** - Complete testing checklist

## 🧪 Testing

### Manual Testing Checklist
1. Start backend and frontend servers
2. Products load from database
3. Add new product → appears in table
4. Edit product → changes persist
5. Delete product → removed from table and database
6. Search filters work correctly
7. Error messages display on failures
8. Loading indicators show during operations

### Test Scenarios
See `VERIFICATION_CHECKLIST.md` for detailed testing scenarios.

## 🔧 Configuration

### Database Connection (`database.py`)
```python
db_url = "postgresql://postgres:12345@localhost:5432/akashraajputh"
```
Update with your PostgreSQL credentials.

### Frontend API URL (`App.js`)
```javascript
const API_BASE_URL = 'http://localhost:8000/api';
```

### CORS Configuration (`main.py`)
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## 🐛 Troubleshooting

### "Failed to fetch products"
- ✓ Check backend is running on port 8000
- ✓ Check PostgreSQL connection
- ✓ Check browser console for CORS errors

### "Product not found" on update
- ✓ Verify product ID exists
- ✓ Check product wasn't deleted

### Frontend won't start
- ✓ Run `npm install` in frontend directory
- ✓ Check Node.js version (14+)
- ✓ Check port 3000 is available

### Backend won't start
- ✓ Install dependencies: `pip install -r requirements.txt`
- ✓ Check Python version (3.8+)
- ✓ Check port 8000 is available
- ✓ Check PostgreSQL is running

## 📊 Database Schema

### Product Table
```sql
CREATE TABLE product (
    id INTEGER PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    discription VARCHAR(255),
    price FLOAT NOT NULL,
    quantity INTEGER NOT NULL
);
```

## 🎓 Key Concepts Demonstrated

1. **REST API Design** - Proper HTTP methods and status codes
2. **CORS** - Cross-origin resource sharing
3. **ORM** - Database operations with SQLAlchemy
4. **React Hooks** - useState, useEffect, useMemo
5. **Async/Await** - Handling asynchronous operations
6. **Error Handling** - Graceful failure management
7. **State Management** - React component state
8. **Form Handling** - Validation and submission

## 🚀 Future Enhancements

- [ ] User authentication and authorization
- [ ] Product categories
- [ ] Product images
- [ ] Inventory history/audit log
- [ ] Bulk operations (import/export)
- [ ] Advanced filtering and sorting
- [ ] Pagination for large datasets
- [ ] Unit and integration tests
- [ ] Docker containerization
- [ ] Production deployment

## 📄 License

This project is provided as-is for educational purposes.

## 👤 Author

Created with FastAPI, React, and PostgreSQL

---

## 🎉 Getting Started

1. Read **START_HERE.md** for quick start
2. Start backend: `python main.py`
3. Start frontend: `npm start`
4. Open http://localhost:3000
5. Start managing products!

For detailed information, see the documentation files in this directory.

**Questions?** Refer to the relevant documentation file for your question.
