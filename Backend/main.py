from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError


from database import SessionLocal
from models import (
    User,
    StudentProfile,
    TeacherProfile,
    InternshipRecord,
    CertificateSubmission,
    ProjectSubmission
)
from schemas import (
    RegisterRequest,
    LoginRequest,
    StudentProfileCreate,
    StudentProfileUpdate,
    StudentProfileResponse,
    TeacherProfileCreate,
    TeacherProfileResponse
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
    if data.role not in ["student", "teacher"]:
        raise HTTPException(
            status_code=400,
            detail="Role must be student or teacher"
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
        "role": user.role,
        "user_id": user.id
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

# Creating a Teacher Profile

@app.post(
    "/teacher/profile",
    response_model=TeacherProfileResponse
)
def create_teacher_profile(
    data: TeacherProfileCreate,
    db: Session = Depends(get_db)
):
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

    if user.role != "teacher":
        raise HTTPException(
            status_code=403,
            detail="Only teachers can create teacher profiles"
        )

    existing_profile = (
        db.query(TeacherProfile)
        .filter(
            TeacherProfile.user_id == data.user_id
        )
        .first()
    )

    if existing_profile:
        raise HTTPException(
            status_code=400,
            detail="Teacher profile already exists"
        )

    profile = TeacherProfile(
        user_id=data.user_id,
        full_name=data.full_name,
        phone=data.phone,
        college=data.college,
        department=data.department,
        designation=data.designation,
        employee_id=data.employee_id,
        subjects=data.subjects
    )

    db.add(profile)
    db.commit()
    db.refresh(profile)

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


@app.get("/teacher/profile/{user_id}",response_model=TeacherProfileResponse)
def get_teacher_profile(
        user_id: int,
        db:Session =Depends(get_db)
):
    profile =(
        db.query(TeacherProfile)
        .filter(TeacherProfile.user_id == user_id)
        .first()
)
    if profile is None:
        raise HTTPException(status_code=404, detail="Teacher profile not found")

    return profile


@app.get("/teacher/students")
def get_all_students(db: Session = Depends(get_db)):

    students =(
        db.query(StudentProfile).all()

    )

    return {
        "total_Students": len(students),
        "students" : students
    }

@app.get("/teacher/student/{user_id}")
def get_student_by_id(
        user_id : int,
        db: Session =
        Depends(get_db)
):
    student =(

     db.query(StudentProfile).filter(
        StudentProfile.user_id == user_id).first()
    )

    if student is None:
        raise HTTPException(status_code=404, detail="Student not found")

    return student

@app.get("/teacher/internships")
def get_teacher_internships(
    db: Session = Depends(get_db)
):
    internships = (
        db.query(InternshipRecord).all()
    )

    return {
        "total_internships": len(internships),
        "internships": internships
    }

@app.get("/teacher/certificates")
def get_teacher_certificates(
        db: Session = Depends(get_db)
):
    certificates = (
        db.query(CertificateSubmission).all()
    )

    return {
        "total_certificates": len(certificates),
        "certificates": certificates
    }

@app.put("/teacher/certificate/{certificate_id}")
def update_certificate_status(
    certificate_id: int,
    status: str,
    db: Session = Depends(get_db)
):
    certificate = (
        db.query(CertificateSubmission)
        .filter(CertificateSubmission.id == certificate_id)
        .first()
    )

    if certificate is None:
        raise HTTPException(
            status_code=404,
            detail="Certificate not found"
        )

    if status not in ["verified", "rejected"]:
        raise HTTPException(
            status_code=400,
            detail="Status must be verified or rejected"
        )

    certificate.status = status

    db.commit()
    db.refresh(certificate)

    return {
        "message": "Certificate status updated",
        "certificate_id": certificate.id,
        "status": certificate.status
    }

@app.get("/teacher/projects")
def get_teacher_projects(
    db: Session = Depends(get_db)
):
    projects = (
        db.query(ProjectSubmission).all()
    )

    return {
        "total_projects": len(projects),
        "projects": projects
    }

@app.put("/teacher/project/{project_id}")
def review_project(
    project_id: int,
    status: str,
    teacher_feedback: str = "",
    db: Session = Depends(get_db)
):
    project = (
        db.query(ProjectSubmission)
        .filter(ProjectSubmission.id == project_id)
        .first()
    )

    if project is None:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    if status not in ["approved", "rejected"]:
        raise HTTPException(
            status_code=400,
            detail="Status must be approved or rejected"
        )

    project.status = status
    project.teacher_feedback = teacher_feedback

    db.commit()
    db.refresh(project)

    return {
        "message": "Project review updated",
        "project_id": project.id,
        "status": project.status,
        "teacher_feedback": project.teacher_feedback
    }

@app.get("/teacher/analytics")
def teacher_analytics(
    db: Session = Depends(get_db)
):
    total_students = db.query(StudentProfile).count()

    total_internships = db.query(InternshipRecord).count()

    total_certificates = db.query(
        CertificateSubmission
    ).count()

    total_projects = db.query(
        ProjectSubmission
    ).count()

    pending_certificates = db.query(
        CertificateSubmission
    ).filter(
        CertificateSubmission.status == "pending"
    ).count()

    pending_projects = db.query(
        ProjectSubmission
    ).filter(
        ProjectSubmission.status == "pending"
    ).count()

    return {
        "total_students": total_students,
        "total_internships": total_internships,
        "total_certificates": total_certificates,
        "total_projects": total_projects,
        "pending_certificates": pending_certificates,
        "pending_projects": pending_projects
    }