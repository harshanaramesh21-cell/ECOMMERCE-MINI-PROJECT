from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app import models, schemas
from app.database import get_db
from app.auth import get_current_user

router = APIRouter(
    prefix="/cart",
    tags=["Cart"]
)

# =========================
# GET CART ITEMS
# =========================
@router.get("/")
def get_cart(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    cart_items = db.query(models.Cart).filter(
        models.Cart.user_id == current_user.id
    ).all()

    result = []

    for item in cart_items:
        product = db.query(models.Product).filter(
            models.Product.id == item.product_id
        ).first()

        result.append({
            "cart_id": item.id,
            "product_id": product.id,
            "name": product.name,
            "image_url": product.image_url,
            "price": product.price,
            "quantity": item.quantity,
            "total": product.price * item.quantity
        })

    return result

# =========================
# ADD TO CART
# =========================
@router.post("/add/{product_id}", response_model=schemas.Cart)
def add_to_cart(
    product_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):

    # Check product exists
    product = db.query(models.Product).filter(
        models.Product.id == product_id
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    # Check if already in cart
    existing_cart = db.query(models.Cart).filter(
        models.Cart.user_id == current_user.id,
        models.Cart.product_id == product_id
    ).first()

    if existing_cart:
        existing_cart.quantity += 1
        db.commit()
        db.refresh(existing_cart)
        return existing_cart

    # Create new cart item
    new_cart = models.Cart(
        user_id=current_user.id,
        product_id=product_id,
        quantity=1
    )

    db.add(new_cart)
    db.commit()
    db.refresh(new_cart)

    return new_cart


# =========================
# UPDATE CART
# =========================
@router.put("/update/{cart_id}", response_model=schemas.Cart)
def update_cart(
    cart_id: int,
    data: schemas.CartUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):

    cart_item = db.query(models.Cart).filter(
        models.Cart.id == cart_id,
        models.Cart.user_id == current_user.id
    ).first()

    if not cart_item:
        raise HTTPException(
            status_code=404,
            detail="Cart item not found"
        )

    cart_item.quantity = data.quantity

    db.commit()
    db.refresh(cart_item)

    return cart_item


# =========================
# DELETE CART
# =========================
@router.delete("/remove/{cart_id}")
def remove_cart(
    cart_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):

    cart_item = db.query(models.Cart).filter(
        models.Cart.id == cart_id,
        models.Cart.user_id == current_user.id
    ).first()

    if not cart_item:
        raise HTTPException(
            status_code=404,
            detail="Cart item not found"
        )

    db.delete(cart_item)
    db.commit()

    return {"message": "Cart item removed"}