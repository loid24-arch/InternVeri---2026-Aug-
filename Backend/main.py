from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from database import SessionLocal
from models import User, StudentProfile
from schemas import (
    RegisterRequest,
    LoginRequest,
    StudentProfileCreate,
    StudentProfileUpdate,
    StudentProfileResponse
)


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
 # Create Student Profile
@app.post(
    "/student/profile",
    response_model=StudentProfileResponse
)
def create_student_profile(
    data: StudentProfileCreate,
    db: Session = Depends(get_db)
):
    # Check if user exists
    user = (
        db.query(User)
        .filter(User.id == data.user_id)
        .first()
    )

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    # Only students can create student profiles
    if user.role != "student":
        raise HTTPException(
            status_code=403,
            detail="Only students can create student profiles"
        )

    # Check if profile already exists
    existing_profile = (
        db.query(StudentProfile)
        .filter(StudentProfile.user_id == data.user_id)
        .first()
    )

    if existing_profile:
        raise HTTPException(
            status_code=400,
            detail="Student profile already exists"
        )

    # Create profile
    profile = StudentProfile(
        user_id=data.user_id,
        full_name=data.full_name,
        phone=data.phone,
        college=data.college,
        department=data.department,
        year=data.year,
        cgpa=data.cgpa,
        skills=data.skills,
        github=data.github,
        linkedin=data.linkedin,
        resume=data.resume
    )

    db.add(profile)
    db.commit()
    db.refresh(profile)

    return profile

# Get Student Profile
@app.get(
    "/student/profile/{user_id}",
    response_model=StudentProfileResponse
)
def get_student_profile(
    user_id: int,
    db: Session = Depends(get_db)
):
    profile = (
        db.query(StudentProfile)
        .filter(StudentProfile.user_id == user_id)
        .first()
    )

    if profile is None:
        raise HTTPException(
            status_code=404,
            detail="Student profile not found"
        )

    return profile

#Student Profile Update 

@app.put(
    "/student/profile/{user_id}",
    response_model=StudentProfileResponse

)
def update_student_profile(
    user_id : int ,
    data : StudentProfileUpdate,
    db: Session = Depends(get_db)
):
    profile = (
        db.query(StudentProfile)
        .filter(StudentProfile.user_id == user_id)
        .first()
    )

    if profile is None:
        raise HTTPException(
            status_code=404,
            detail="Student profile not found"
        
        )


    profile.full_name = data.full_name
    profile.phone = data.phone
    profile.college = data.college
    profile.department = data.department
    profile.year = data.year
    profile.cgpa = data.cgpa
    profile.skills = data.skills
    profile.github = data.github
    profile.linkedin = data.linkedin
    profile.resume = data.resume


    db.commit()
    db.refresh(profile)

    return profile
