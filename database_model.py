from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy import Column, Integer, String, Float

Base  =declarative_base() # this is the base class for all our models. It is used to create the tables in the database.


class Product(Base):
    __tablename__ = "product"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    discription = Column(String)
    price = Column(Float)
    quantity = Column(Integer)


 