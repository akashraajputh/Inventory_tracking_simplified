from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from models import Product
from database import session,engine
import database_model
from  sqlalchemy.orm import Session
app = FastAPI()

# Add CORS middleware to allow frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:8000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# for CURD operations we can use SQLAlchemy(HTTPS) and for database we can use SQLite or PostgreSQL

database_model.Base.metadata.create_all(bind=engine) # this will create the tables in the database if they do not exist already.

@app.get("/")
def greet():
    return {"message": "Welcome Akash"}

products =[
    Product(id =1, name="Phone", discription="budget phone", price=10.99, quantity=100),
    Product(id =2, name="Laptop", discription="gaming laptop", price=999.99, quantity=50),
    Product(id =3, name="Headphones", discription="wireless headphones", price=199.99, quantity=200),
    Product(id =7, name="Smartwatch", discription="fitness smartwatch", price=149.99, quantity=150)


]
 
def get_db():
    db = session()
    try:
        yield db
    finally:
        db.close()

def init_db():
    db = session()
    count = db.query(database_model.Product).count()
    if count == 0:
     for product in products:
         db.add(database_model.Product(**product.dict()))
     db.commit()
init_db()

    
    


@app.get("/api/products")
def get_all_products(db: Session =Depends(get_db)):
    db_products = db.query(database_model.Product) .order_by(database_model.Product.id)\
                    .all()
    return db_products

@app.get("/api/products/{id}")
def get_product_by_id(id: int,db: Session =Depends(get_db)):
    db_product = db.query(database_model.Product).filter(database_model.Product.id == id).first()
    if db_product:
        return db_product   
    return {"message": "Product not found"} 


@app.post("/api/products")
def add_product(product: Product,db: Session =Depends(get_db)):
    db_product = database_model.Product(**product.dict())
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product


@app.put("/api/products/{id}")
def update_product(id: int, product: Product,db: Session =Depends(get_db)):
    db_product = db.query(database_model.Product).filter(database_model.Product.id == id).first()
    if db_product:
        db_product.name = product.name
        db_product.discription = product.discription
        db_product.price = product.price
        db_product.quantity = product.quantity
        db.commit()
        db.refresh(db_product)
        return db_product
    else:
        return {"message": "Product not found"}


@app.delete("/api/products/{id}")
def delete_product(id: int,db: Session =Depends(get_db)):
    db_product = db.query(database_model.Product).filter(database_model.Product.id == id).first()
    if db_product:
        db.delete(db_product)
        db.commit()
        return {"message": "Product deleted successfully"}
    else:
        return {"message": "Product not found"}
    
    
'''{SqlAlchemy is a popular Object-Relational Mapping (ORM) 
  library for Python that provides a high-level interface for working with databases.
 It allows developers to interact with databases using Python objects and classes, 
 abstracting away the underlying SQL queries. 
 With SQLAlchemy, you can define your database schema using Python classes, and
   it will handle the translation between your Python code and the database.
     This makes it easier to work with databases and helps to prevent common issues like SQL injection attacks.
'''
# for installing  sqlalchemy we can use pip install sqlalchemy
# use psycopg2 for postgresql database and for sqlite we can use sqlite3 which is inbuilt in python
