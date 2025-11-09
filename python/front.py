from fastapi import APIRouter
from fastapi.templating import Jinja2Templates



front_router = APIRouter(prefix="/front")


templates = Jinja2Templates(directory="static")


@front_router.get("index.html")
def get_index():
    ...
