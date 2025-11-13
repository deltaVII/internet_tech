from typing import Annotated, Optional, Any
from datetime import datetime
from datetime import timedelta
import json

from fastapi import APIRouter, Depends, Response, Header, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import select

from bd import get_session, Product


product_router = APIRouter(prefix="/product")

@product_router.get("/all")
def get_products(
    session: Annotated[Session, Depends(get_session)],
):
    stmt_products = select(Product)
    products = session.scalars(stmt_products)
    return {'products': [
        {
            "product_id": product.product_id,
            "name": product.name,
            "description": product.description,
            "img_url": product.img_url,
            "cost": product.cost,
        } for product in products.all()
    ]}

@product_router.get("/{product_id}")
def get_product(
    session: Annotated[Session, Depends(get_session)],
    product_id: int
):
    stmt_product = select(Product).where(Product.product_id==product_id)
    product = session.scalar(stmt_product)
    if product is None:
        raise HTTPException(status_code=404)
    else:
        return {
            "product_id": product.product_id,
            "name": product.name,
            "description": product.description,
            "img_url": product.img_url,
            "cost": product.cost,
        }