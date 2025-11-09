from typing import Annotated, Optional, Any
from datetime import datetime
from datetime import timedelta
from hashlib import sha256

from fastapi import APIRouter, Depends, Response, Header, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from sqlalchemy import select
import jwt

from bd import get_session, User


ALGORITHM = 'HS256'
EXPIRATION_TIME = timedelta(days=30)
SECRET_KEY = "1"

def verify_token(token: str) -> Optional[int]:
    try:
        decoded_data = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return decoded_data["user_id"]
    except jwt.PyJWTError as ex:
        return None

def create_token(data: dict[str, Any]):
    expiration = datetime.now() + EXPIRATION_TIME
    data.update({'exp': expiration})
    return jwt.encode(data, SECRET_KEY, algorithm=ALGORITHM)

def verify_user(token: Annotated[str | None, Header(alias="Authorization")]=None) -> int:
    if token is None or (user_id := verify_token(token)) is None:
        raise HTTPException(status_code=401)
    return user_id


user_router = APIRouter(prefix="/user")


class RegisterSchema(BaseModel):
    login: str
    password: str
    is_organisation: bool

class LoginSchema(BaseModel):
    login: str
    password: str


@user_router.post("/register")
def register_user(
    session: Annotated[Session, Depends(get_session)],
    register_data: RegisterSchema
):
    register_data.password = sha256(register_data.password.encode()).hexdigest()
    new_user = User(**register_data.model_dump())
    session.add(new_user)
    try:
        session.commit()
    except IntegrityError:
        raise HTTPException(status_code=409)
    else:
        return Response(status_code=201)

@user_router.post("/login")
def login_user(
    session: Annotated[Session, Depends(get_session)],
    login_data: LoginSchema
):
    stmt_user = select(User) \
        .where(User.login == login_data.login) \
        .where(User.password == sha256(login_data.password.encode()).hexdigest())
    user = session.scalar(stmt_user)
    if user is None:
        raise HTTPException(status_code=400)
    else:
        return {"token": create_token({"user_id": user.user_id})}
    