from pydantic import BaseModel, Field
from typing import Optional

class ProductBase(BaseModel):
    name: str = Field(..., min_length=1)
    description: str = Field(..., min_length=0)
    quantity: int = Field(..., ge=0)
    price: float = Field(..., ge=0)

class ProductCreate(ProductBase):
    pass

class ProductUpdate(BaseModel):
    name: Optional[str]
    description: Optional[str]
    quantity: Optional[int]
    price: Optional[float]

class ProductOut(ProductBase):
    id: int
    class Config:
        from_attributes = True



class UserBase(BaseModel):
    name: str = Field(..., min_length=1)
    role: int = Field(..., ge=0)
    email: str = Field(..., min_length=1)
    password: str = Field(..., min_length=1)

class UserCreate(UserBase):
    pass

class UserUpdate(BaseModel):
    name: Optional[str]
    role: Optional[int]
    email: Optional[str]
    password: Optional[str]

class UserOut(UserBase):
    id: int
    class Config:
        from_attributes = True
