from fastapi import APIRouter, Request, HTTPException
from fastapi.responses import FileResponse
from fastapi.templating import Jinja2Templates
from fastapi.staticfiles import StaticFiles


front_router = APIRouter(prefix="/front")
front_router.mount("/static", StaticFiles(directory="static"))

templates = Jinja2Templates(directory="static")


@front_router.get("/main.html")
def get_index(request: Request):
    return templates.TemplateResponse(
        request=request, name="html/main.html"
    )

@front_router.get("/auth.html")
def get_auth(request: Request):
    return templates.TemplateResponse(
        request=request, name="html/auth.html"
    )

@front_router.get("/order.html")
def get_order(request: Request):
    return templates.TemplateResponse(
        request=request, name="html/order.html"
    )

@front_router.get("/product.html")
def get_product(request: Request):
    return templates.TemplateResponse(
        request=request, name="html/product.html"
    )

@front_router.get("/basket.html")
def get_basket(request: Request):
    return templates.TemplateResponse(
        request=request, name="html/basket.html"
    )

@front_router.get("/js/{name}")
def get_js(name: str):
    if ".." in name or "/" in name or "\\" in name:
        raise HTTPException(400)
    return FileResponse(f"static/js/{name}")

@front_router.get("/style.css")
def get_styles():
    return FileResponse("static/style.css")

@front_router.get("/img/Logo.svg")
def get_logo():
    return FileResponse("static/img/Logo.svg")

@front_router.get("/img/tv/{name}")
def get_tv_img(name: str):
    if ".." in name or "/" in name or "\\" in name:
        raise HTTPException(400)
    return FileResponse(f"static/img/tv/{name}", media_type="webp")

