from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app import models
from app.auth import get_current_user

router = APIRouter(
    prefix="/orders",
    tags=["Orders"]
)

# =========================
# PLACE ORDER
# =========================
@router.post("/")
def place_order(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):

    cart_items = db.query(models.Cart).filter(
        models.Cart.user_id == current_user.id
    ).all()

    if not cart_items:
        raise HTTPException(status_code=400, detail="Cart is empty")

    for item in cart_items:

        order = models.Order(
            user_id=current_user.id,
            product_id=item.product_id,
            quantity=item.quantity,
            status="Placed"
        )

        db.add(order)

    db.commit()

    # clear cart
    db.query(models.Cart).filter(
        models.Cart.user_id == current_user.id
    ).delete()

    db.commit()

    return {"message": "Order placed successfully"}


# =========================
# GET USER ORDERS
# =========================
@router.get("/my-orders")
def my_orders(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):

    orders = db.query(models.Order).filter(
        models.Order.user_id == current_user.id
    ).all()

    result = []

    for order in orders:

        product = db.query(models.Product).filter(
            models.Product.id == order.product_id
        ).first()

        result.append({
            "order_id": order.id,
            "status": order.status,
            "items": [
                {
                    "product_id": product.id,
                    "name": product.name,
                    "image_url": product.image_url,
                    "price": product.price,
                    "quantity": order.quantity,
                    "total": product.price * order.quantity
                }
            ]
        })

    return result

@router.get("/admin/all")
def get_all_orders(
    db: Session = Depends(get_db)
):

    orders = db.query(models.Order).all()

    result = []

    for order in orders:

        product = db.query(models.Product).filter(
            models.Product.id == order.product_id
        ).first()

        result.append({
            "order_id": order.id,
            "status": order.status,
            "product": product.name,
            "price": product.price,
            "quantity": order.quantity
        })

    return result

@router.put("/admin/status/{order_id}")
def update_order_status(
    order_id: int,
    status: str,
    db: Session = Depends(get_db)
):

    order = db.query(models.Order).filter(
        models.Order.id == order_id
    ).first()

    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    order.status = status

    db.commit()

    return {"message": "Order status updated"}