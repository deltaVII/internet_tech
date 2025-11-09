from fastapi import FastAPI
from fastapi.responses import FileResponse


app = FastAPI()

@app.get("/favicon.ico")
def get_favicon():
    return FileResponse("static/favicon.ico")


@app.get("/drop_tables")
def drop_tables():
    from bd import bd_engine, Base
    with bd_engine.begin() as conn:
        Base.metadata.drop_all(conn)

def include():
    from user import user_router
    from product import product_router
    from basket import basket_router
    from order import order_router
    from front import front_router
    app.include_router(user_router)
    app.include_router(product_router)
    app.include_router(basket_router)
    app.include_router(order_router)
    app.include_router(front_router)


def create_tables():
    from bd import bd_engine, Base
    with bd_engine.begin() as conn:
        Base.metadata.create_all(conn)



include()
create_tables()

