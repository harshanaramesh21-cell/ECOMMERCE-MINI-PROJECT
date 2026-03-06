from pydantic import BaseModel
from typing import Optional, List
from pydantic import BaseModel
from typing import Optional


# =========================
# USER SCHEMAS
# =========================

class UserCreate(BaseModel):
    name: str
    email: str
    password: str
    role: Optional[str] = "user"


class UserLogin(BaseModel):
    email: str
    password: str


class UserResponse(BaseModel):
    id: int
    name: str
    email: str

    class Config:
        from_attributes = True


# =========================
# TOKEN SCHEMA
# =========================

class Token(BaseModel):
    access_token: str
    token_type: str
    role: str


# =========================
# PRODUCT SCHEMAS
# =========================

class ProductBase(BaseModel):
    name: str
    description: str
    price: float
    image_url: Optional[str] = None
    category: Optional[str] = None
    stock: int


class ProductCreate(ProductBase):
    pass


class ProductUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    image_url: Optional[str] = None
    category: Optional[str] = None
    stock: Optional[int] = None


class Product(ProductBase):
    id: int

    class Config:
        from_attributes = True


# =========================
# CART SCHEMAS
# =========================

class CartBase(BaseModel):
    product_id: int
    quantity: int


class CartCreate(CartBase):
    pass


class CartUpdate(BaseModel):
    quantity: int


class Cart(BaseModel):
    id: int
    product_id: int
    quantity: int
    user_id: int

    class Config:
        from_attributes = True


# =========================
# ORDER SCHEMAS
# =========================

class OrderBase(BaseModel):
    total_price: float


class OrderCreate(OrderBase):
    pass


class Order(OrderBase):
    id: int
    user_id: int

    class Config:
        from_attributes = True