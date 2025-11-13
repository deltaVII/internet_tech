from typing import Annotated, Optional, Any
from datetime import datetime
from datetime import timedelta

from pydantic import BaseModel, EmailStr
from fastapi import APIRouter, Depends, Response, Header, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import select

from bd import get_session, Product, Basket, Order, OrderProduct, User
from user import verify_user


order_router = APIRouter(prefix="/order")

@order_router.get("/my")
def get_my_orders(
    session: Annotated[Session, Depends(get_session)],
    user_id: Annotated[int, Depends(verify_user)],
):
    stmt_orders = select(Order) \
        .where(Order.user_id==user_id)
    orders = session.scalars(stmt_orders)

    return {'orders': [
        {
            "order_id": order.order_id,
            "cost": order.cost,
            "mail": order.mail,
            "address": order.address,
            "products": [{
                    "count": order_product.count,
                    "product_id": order_product.product_id,
                    "name": order_product.product.name,
                    "cost": order_product.product.cost,
                } for order_product in order.order_product
            ],
        } for order in orders.unique()
    ]}


class CreateOrderSchema(BaseModel):
    mail: EmailStr
    address: str

@order_router.post("/")
def add_to_basket(
    session: Annotated[Session, Depends(get_session)],
    user_id: Annotated[int, Depends(verify_user)],
    create_order_data: CreateOrderSchema
):
    stmt_basket = select(Basket).where(Basket.user_id==user_id)
    basket = session.scalars(stmt_basket)

    
    stmt_user = select(User) \
        .where(User.user_id == user_id)
    user = session.scalar(stmt_user)
    assert user

    order = Order()
    order.cost = 0
    order.mail = create_order_data.mail
    order.address = create_order_data.address
    order.user_id = user_id

    for i in basket.all():
        session.delete(i)
        order.order_product.append(
            OrderProduct(count=i.count, product_id=i.product_id)
        )
        order.cost += (i.product.cost - (i.product.cost // 10 if user.is_organisation else 0)) * i.count

    if not order.order_product:
        raise HTTPException(409)
    
    session.add(order)
    session.commit()

