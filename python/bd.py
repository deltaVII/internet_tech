from typing import Generator

from sqlalchemy import create_engine, ForeignKey
from sqlalchemy.orm import Session, DeclarativeBase, Mapped, mapped_column, relationship


bd_engine = create_engine("postgresql://tvuser:qejwqwekkSDFksdofkPSDFkskdflSDFMSDF@postgres:5432/tv")


def get_session() -> Generator[Session, None, None]:
    with Session(bd_engine) as session:
        yield session
        Base.metadata.create_all(session.connection())


class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = 'user'
    
    user_id: Mapped[int] = mapped_column(primary_key=True)
    login: Mapped[str] = mapped_column(nullable=False, unique=True)
    password: Mapped[str] = mapped_column(nullable=False)
    is_organisation: Mapped[bool] = mapped_column(nullable=False, default=False)


class Product(Base):
    __tablename__ = 'product'

    product_id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(nullable=False)
    img_url: Mapped[str] = mapped_column(nullable=False)
    cost: Mapped[int] = mapped_column(nullable=False) # В рублях
    description: Mapped[str] = mapped_column(nullable=False)


class Basket(Base):
    __tablename__ = 'basket'

    user_id: Mapped[int] = mapped_column(ForeignKey("user.user_id"), nullable=False, primary_key=True)
    product_id: Mapped[int] = mapped_column(ForeignKey("product.product_id"), nullable=False, primary_key=True)
    count: Mapped[int] = mapped_column(nullable=False)

    product: Mapped["Product"] = relationship(lazy='joined')


class Order(Base):
    __tablename__ = 'order'

    order_id: Mapped[int] = mapped_column(primary_key=True)
    cost: Mapped[int] = mapped_column(nullable=False) # В рублях    
    address: Mapped[str]  = mapped_column(nullable=False)
    mail: Mapped[str]  = mapped_column(nullable=False)
    user_id: Mapped[int] = mapped_column(ForeignKey("user.user_id"), nullable=False)

    order_product: Mapped[list["OrderProduct"]] = relationship(lazy='joined')


class OrderProduct(Base):
    __tablename__ = 'order_product'

    order_id: Mapped[int] = mapped_column(ForeignKey("order.order_id"), nullable=False, primary_key=True)
    product_id: Mapped[int] = mapped_column(ForeignKey("product.product_id"), nullable=False, primary_key=True)
    count: Mapped[int] = mapped_column(nullable=False)

    product: Mapped["Product"] = relationship(lazy='joined')
