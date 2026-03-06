from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base


# =========================
# USER TABLE
# =========================
class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String, nullable=False)

    email = Column(String, unique=True, index=True, nullable=False)

    password = Column(String, nullable=False)

    role = Column(String, default="user")

    cart_items = relationship("Cart", back_populates="user")

    orders = relationship("Order", back_populates="user")


# =========================
# PRODUCT TABLE
# =========================
class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String, nullable=False)

    description = Column(String)

    price = Column(Float, nullable=False)

    image_url = Column(String)

    category = Column(String)

    stock = Column(Integer, default=0)

    cart_items = relationship("Cart", back_populates="product")

    orders = relationship("Order", back_populates="product")


# =========================
# CART TABLE
# =========================
class Cart(Base):
    __tablename__ = "cart"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    product_id = Column(Integer, ForeignKey("products.id"))

    quantity = Column(Integer, default=1)

    user = relationship("User", back_populates="cart_items")

    product = relationship("Product", back_populates="cart_items")


# =========================
# ORDER TABLE
# =========================
# =========================
# ORDER TABLE
# =========================
class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    product_id = Column(Integer, ForeignKey("products.id"))

    quantity = Column(Integer)

    status = Column(String, default="Placed")
    status = Column(String, default="Approved")
    status = Column(String, default="Reject")
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="orders")

    product = relationship("Product", back_populates="orders")


