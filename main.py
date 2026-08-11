from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from database import SessionLocal
from models import User
from schemas import RegisterRequest, LoginRequest


app = FastAPI(title="Intern-Veri API")


# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Database connection
def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()


# Home
@app.get("/")
def home():
    return {
        "message": "Intern-Veri Backend is Running!"
    }


# Register
@app.post("/register")
def register(
    data: RegisterRequest,
    db: Session = Depends(get_db)
):

    # Check role
    if data.role not in ["student", "mentor"]:
        raise HTTPException(
            status_code=400,
            detail="Role must be student or mentor"
        )

    # Check existing email
    existing_user = (
        db.query(User)
        .filter(User.email == data.email)
        .first()
    )

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    # Create user
    user = User(
        email=data.email,
        password=data.password,
        role=data.role
    )

    db.add(user)

    try:
        db.commit()
        db.refresh(user)

    except IntegrityError:
        db.rollback()

        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    return {
        "message": "User registered successfully",
        "email": user.email,
        "role": user.role
    }


# Login
@app.post("/login")
def login(
    data: LoginRequest,
    db: Session = Depends(get_db)
):

    # Find user
    user = (
        db.query(User)
        .filter(User.email == data.email)
        .first()
    )

    if user is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    # Check password
    if user.password != data.password:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    # Check role
    if user.role != data.role:
        raise HTTPException(
            status_code=403,
            detail=f"This account is registered as {user.role}"
        )

    return {
        "message": "Login successful",
        "email": user.email,
        "role": user.role
    }