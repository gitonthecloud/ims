from pydantic import BaseModel, Field
from typing import Optional

class ItemBase(BaseModel):
    name: str = Field(..., min_length=1)
    description: str = Field(..., min_length=0)
    quantity: int = Field(..., ge=0)
    price: float = Field(..., ge=0)

class ItemCreate(ItemBase):
    pass

class ItemUpdate(BaseModel):
    name: Optional[str]
    description: Optional[str]
    quantity: Optional[int]
    price: Optional[float]

class ItemOut(ItemBase):
    id: int
    class Config:
        from_attributes = True
