from fastapi import FastAPI

from app.database import Base, engine
from fastapi.middleware.cors import CORSMiddleware


# import models FIRST (IMPORTANT)
from app import models

# import routers
from app.auth import router as auth_router
from app.routers.products import router as products_router
from app.routers.cart import router as cart_router
from app.routers.orders import router as orders_router


# =========================
# CREATE DATABASE TABLES
# =========================
Base.metadata.create_all(bind=engine)


# =========================
# CREATE FASTAPI APP
# =========================
app = FastAPI(
    title="E-Commerce API",
    version="1.0"
)


# =========================
# INCLUDE ROUTERS
# =========================
app.include_router(auth_router)
app.include_router(products_router)
app.include_router(cart_router)
app.include_router(orders_router)


# =========================
# ROOT ENDPOINT
# =========================
@app.get("/")
def home():
    return {"message": "API running successfully"}




app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)