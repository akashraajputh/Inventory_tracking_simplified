# Architecture Diagram

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        INTERNET BROWSER                         │
│                    http://localhost:3000                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              REACT FRONTEND (App.js)                     │  │
│  │                                                          │  │
│  │  • Product Form (Add/Edit)                             │  │
│  │  • Product Table (Display)                             │  │
│  │  • Search Box                                           │  │
│  │  • Status Messages & Errors                            │  │
│  │                                                          │  │
│  │  State Variables:                                       │  │
│  │  • products[] (from database)                          │  │
│  │  • form {} (edit/add)                                  │  │
│  │  • loading (API in progress)                           │  │
│  │  • error (error messages)                              │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│  HTTP/REST API Requests & Responses                             │
│  API_BASE_URL = http://localhost:8000/api                       │
└─────────────────────────────────────────────────────────────────┘
                            ↕️  HTTP
            ╔═════════════════════════════════════╗
            ║  NETWORK / INTERNET / LOCALHOST    ║
            ╚═════════════════════════════════════╝
                            ↕️  HTTP
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND SERVER                                │
│                 http://localhost:8000                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │         FASTAPI APPLICATION (main.py)                   │  │
│  │                                                          │  │
│  │  ┌─── CORS MIDDLEWARE ───┐                             │  │
│  │  │ Allow requests from    │                             │  │
│  │  │ localhost:3000         │                             │  │
│  │  └────────────────────────┘                             │  │
│  │                                                          │  │
│  │  Routes:                                                │  │
│  │  • GET  /api/products      → Fetch all                 │  │
│  │  • GET  /api/products/{id} → Fetch one                 │  │
│  │  • POST /api/products      → Create                    │  │
│  │  • PUT  /api/products/{id} → Update                    │  │
│  │  • DELETE /api/products/{id} → Delete                  │  │
│  │                                                          │  │
│  └──────────────────────────────────────────────────────────┘  │
│                            ↕️ ORM
│  ┌──────────────────────────────────────────────────────────┐  │
│  │      SQLALCHEMY ORM (database_model.py)                 │  │
│  │                                                          │  │
│  │  Product Model:                                         │  │
│  │  • id (primary key)                                     │  │
│  │  • name                                                 │  │
│  │  • discription                                          │  │
│  │  • price                                                │  │
│  │  • quantity                                             │  │
│  │                                                          │  │
│  └──────────────────────────────────────────────────────────┘  │
│                            ↕️ SQL
│  ┌──────────────────────────────────────────────────────────┐  │
│  │        POSTGRESQL DATABASE (akashraajputh)              │  │
│  │                                                          │  │
│  │  Table: product                                         │  │
│  │  ┌─────────────────────────────────────────┐           │  │
│  │  │ id  │ name  │ discription │ price │ qty │           │  │
│  │  ├─────┼───────┼─────────────┼───────┼─────┤           │  │
│  │  │  1  │ Phone │ budget      │ 10.99 │ 100 │           │  │
│  │  │  2  │ Laptop│ gaming      │999.99 │  50 │           │  │
│  │  │  3  │ Head  │ wireless    │199.99 │ 200 │           │  │
│  │  └─────┴───────┴─────────────┴───────┴─────┘           │  │
│  │                                                          │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

## Request Flow Examples

### 1. ADD PRODUCT FLOW
```
┌──────────────┐
│ User Submits │
│ Add Form     │
└──────┬───────┘
       │ Click "Add"
       ▼
┌──────────────────────────────────┐
│ Frontend validates form           │
│ • Check required fields          │
│ • Convert types                  │
└──────┬───────────────────────────┘
       │
       ▼
┌──────────────────────────────────┐
│ POST /api/products               │
│ Body: {                          │
│   "id": 10,                      │
│   "name": "Tablet",              │
│   "discription": "...",          │
│   "price": 299.99,               │
│   "quantity": 75                 │
│ }                                │
└──────┬───────────────────────────┘
       │ HTTP Request
       ▼ (Port 8000)
┌──────────────────────────────────┐
│ Backend FastAPI Route            │
│ @app.post("/api/products")       │
└──────┬───────────────────────────┘
       │
       ▼
┌──────────────────────────────────┐
│ Create SQLAlchemy Product        │
│ db_product = Product(...)        │
└──────┬───────────────────────────┘
       │
       ▼
┌──────────────────────────────────┐
│ Add to session                   │
│ db.add(db_product)               │
└──────┬───────────────────────────┘
       │
       ▼
┌──────────────────────────────────┐
│ Commit to database               │
│ db.commit()                      │
└──────┬───────────────────────────┘
       │ SQL INSERT
       ▼
┌──────────────────────────────────┐
│ PostgreSQL stores record         │
│ INSERT INTO product VALUES(...)  │
└──────┬───────────────────────────┘
       │
       ▼
┌──────────────────────────────────┐
│ Refresh object                   │
│ db.refresh(db_product)           │
└──────┬───────────────────────────┘
       │
       ▼
┌──────────────────────────────────┐
│ Return saved product as JSON     │
│ { "id": 10, ... }                │
└──────┬───────────────────────────┘
       │ JSON Response
       ▼ (Port 3000)
┌──────────────────────────────────┐
│ Frontend receives response        │
│ status: 200 OK                   │
└──────┬───────────────────────────┘
       │
       ▼
┌──────────────────────────────────┐
│ Call fetchProducts()             │
│ GET /api/products                │
└──────┬───────────────────────────┘
       │
       ▼
┌──────────────────────────────────┐
│ Backend returns all products     │
│ (now includes the new tablet)    │
└──────┬───────────────────────────┘
       │
       ▼
┌──────────────────────────────────┐
│ Update state                     │
│ setProducts([...new data])       │
└──────┬───────────────────────────┘
       │
       ▼
┌──────────────────────────────────┐
│ React re-renders                 │
│ • Table shows new product        │
│ • Success message displays       │
│ • Form clears                    │
└──────────────────────────────────┘
```

### 2. EDIT PRODUCT FLOW
```
User clicks "Edit"
       │
       ▼ (Same as Add but with PUT instead of POST)
PUT /api/products/{id}
       │
       ▼
Backend finds product by ID
       │
       ▼
Updates fields
       │
       ▼
Commits to database
       │
       ▼
Returns updated product
       │
       ▼
Frontend refreshes table
       │
       ▼
Table shows updated values
```

### 3. DELETE PRODUCT FLOW
```
User clicks "Delete"
       │
       ▼
Confirmation dialog
       │
       ▼ (if confirmed)
DELETE /api/products/{id}
       │
       ▼
Backend finds product by ID
       │
       ▼
db.delete(db_product)
       │
       ▼
Commits deletion
       │
       ▼
Returns confirmation
       │
       ▼
Frontend refreshes table
       │
       ▼
Product removed from UI & database
```

## Data Flow Diagram

```
┌─────────────────┐
│ React Component │
│  (App.js)       │
└────────┬────────┘
         │
         │ useState
         │ ├─→ products[]
         │ ├─→ form{}
         │ ├─→ loading
         │ ├─→ error
         │ └─→ editingId
         │
         │ useEffect
         │ └─→ fetchProducts()
         │
         │ Event Handlers
         │ ├─→ handleAddProduct()
         │ ├─→ handleEditProduct()
         │ ├─→ handleDeleteProduct()
         │ └─→ handleInputChange()
         │
         ▼
    ┌─────────────┐
    │  HTTP API   │
    │   Calls     │
    └────┬────────┘
         │
         ├─ GET    /api/products
         ├─ POST   /api/products
         ├─ PUT    /api/products/{id}
         └─ DELETE /api/products/{id}
         │
         ▼
    ┌─────────────┐
    │   FastAPI   │
    │  Routes     │
    └────┬────────┘
         │
         ├─ get_all_products()
         ├─ add_product()
         ├─ update_product()
         └─ delete_product()
         │
         ▼
    ┌─────────────┐
    │  SQLAlchemy │
    │    ORM      │
    └────┬────────┘
         │
         ▼
    ┌─────────────┐
    │ PostgreSQL  │
    │  Database   │
    └─────────────┘
```

## Component Communication

```
App.js (State Management)
│
├─→ Header Component
│   └─→ Search Input → filters products
│
├─→ Main Content
│   │
│   ├─→ Product Form
│   │   └─→ Sends POST/PUT to backend
│   │
│   ├─→ Summary Card
│   │   └─→ Shows filtered product count
│   │
│   └─→ Product Table
│       ├─→ Edit Button → populate form
│       └─→ Delete Button → DELETE request
│
└─→ Side Panel
    └─→ Promo Card

All Components
│
└─→ Share State via Props
    ├─→ products (data to display)
    ├─→ loading (show spinners)
    ├─→ error (show error messages)
    └─→ status (show success messages)
```

This architecture ensures:
✅ Clean separation of frontend and backend
✅ Stateless API communication
✅ Database is single source of truth
✅ Scalable and maintainable
✅ Easy to test and debug
