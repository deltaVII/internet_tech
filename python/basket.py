from typing import Annotated, Optional, Any
from datetime import datetime
from datetime import timedelta
import json

from fastapi import APIRouter, Depends, Response, Header, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import select

from bd import get_session, Product, Basket
from user import verify_user


basket_router = APIRouter(prefix="/basket")

@basket_router.get("/my")
def get_my_basket(
    session: Annotated[Session, Depends(get_session)],
    user_id: Annotated[int, Depends(verify_user)],
):
    stmt_basket = select(Basket) \
        .where(Basket.user_id==user_id)
    basket = session.scalars(stmt_basket)
    return {'basket': [
        {
            "product_id": product.product_id,
            "count": product.count,
            "product_name": product.product.name,
        } for product in basket.all()
    ]}

@basket_router.post("/{product_id}")
def add_to_basket(
    session: Annotated[Session, Depends(get_session)],
    user_id: Annotated[int, Depends(verify_user)],
    product_id: int,
):
    stmt_product = select(Product).where(Product.product_id==product_id)
    product = session.scalar(stmt_product)
    if product is None:
        raise HTTPException(404)
    stmt_basket = select(Basket) \
        .where(Basket.user_id==user_id) \
        .where(Basket.product_id==product_id)
    basket = session.scalar(stmt_basket)
    if basket is None:
        basket = Basket()
        basket.user_id = user_id
        basket.product_id = product_id
        basket.count = 1
    else:
        basket.count += 1
    session.add(basket)
    session.commit()

@basket_router.delete("/{product_id}")
def delete_from_basket(
    session: Annotated[Session, Depends(get_session)],
    user_id: Annotated[int, Depends(verify_user)],
    product_id: int,
):
    stmt_product = select(Product).where(Product.product_id==product_id)
    product = session.scalar(stmt_product)
    if product is None:
        raise HTTPException(404)
    stmt_basket = select(Basket) \
        .where(Basket.user_id==user_id) \
        .where(Basket.product_id==product_id)
    basket = session.scalar(stmt_basket)
    if basket is None:
        raise HTTPException(409)
    elif basket.count == 1:
        session.delete(basket)
        session.commit()
    else:
        basket.count -= 1
        session.commit()

