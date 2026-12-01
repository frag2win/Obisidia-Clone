from datetime import datetime, timedelta, timezone
import bcrypt
import jwt
from fastapi import APIRouter, Depends, HTTPException, Response, status
from pydantic import BaseModel, EmailStr
from pymongo.errors import DuplicateKeyError
from app.core.config import settings
from app.db.mongo import get_db
from app.dependencies import get_current_user
from app.schemas.user import UserCreate, UserOut

router = APIRouter(prefix="/api/auth", tags=["Auth"])


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


def _create_access_token(user_id: str) -> str:
    expire = datetime.now(timezone.utc) + timedelta(
        minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES
    )
    return jwt.encode(
        {"sub": user_id, "exp": expire},
        settings.JWT_SECRET_KEY,
        algorithm=settings.JWT_ALGORITHM,
    )


def _set_auth_cookie(response: Response, token: str) -> None:
    response.set_cookie(
        key="access_token",
        value=token,
        httponly=True,
        secure=settings.COOKIE_SECURE,
        samesite="lax",
        max_age=settings.ACCESS_TOKEN_EXPIRE_MINUTES * 60,
        path="/",
    )


@router.post("/register", response_model=UserOut, status_code=status.HTTP_201_CREATED)
async def register(payload: UserCreate, response: Response):
    db = get_db()
    email = payload.email.lower().strip()
    password_hash = bcrypt.hashpw(
        payload.password.encode("utf-8"), bcrypt.gensalt()
    ).decode("utf-8")
    now = datetime.now(timezone.utc)
    doc = {
        "full_name": payload.full_name.strip(),
        "email": email,
        "password_hash": password_hash,
        "created_at": now,
    }
    try:
        result = await db.users.insert_one(doc)
    except DuplicateKeyError:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists.",
        )

    user_id = str(result.inserted_id)
    _set_auth_cookie(response, _create_access_token(user_id))
    return UserOut(
        id=user_id,
        full_name=doc["full_name"],
        email=doc["email"],
        created_at=now,
    )


@router.post("/login", response_model=UserOut)
async def login(payload: LoginRequest, response: Response):
    db = get_db()
    user = await db.users.find_one({"email": payload.email.lower().strip()})
    if not user or not bcrypt.checkpw(
        payload.password.encode("utf-8"),
        user["password_hash"].encode("utf-8"),
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password.",
        )

    user_id = str(user["_id"])
    _set_auth_cookie(response, _create_access_token(user_id))
    return UserOut(
        id=user_id,
        full_name=user["full_name"],
        email=user["email"],
        created_at=user["created_at"],
    )


@router.post("/logout")
async def logout(response: Response):
    response.delete_cookie(key="access_token", path="/")
    return {"detail": "Logged out."}


@router.get("/me", response_model=UserOut)
async def me(current_user: dict = Depends(get_current_user)):
    return UserOut(**current_user)
