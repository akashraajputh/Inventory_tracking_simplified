
from pydantic import BaseModel
from dataclasses import dataclass



#@dataclass
class Product(BaseModel):
    id: int
    name: str
    discription: str
    price: float
    quantity: int
    