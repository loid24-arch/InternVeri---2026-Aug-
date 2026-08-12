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
    ProjectSubmission,
    Internship, 
    SavedInternship,
    InternshipApplication,
    InternshipProgress,
    StudentDeadline
)

from schemas import (
    RegisterRequest,
    LoginRequest,
    StudentProfileCreate,
    StudentProfileUpdate,
    StudentProfileResponse,

    SavedInternshipResponse,
    InternshipApplicationResponse,
    InternshipProgressResponse,
    StudentDeadlineResponse,
    StudentDashboardResponse,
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

# Delete Student Profile
@app.delete(
    "/student/profile/{user_id}"
)
def delete_student_profile(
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

    db.delete(profile)
    db.commit()

    return {
        "message": "Student profile deleted successfully",
        "user_id": user_id
    }


# Get all internships
@app.get("/internships")
def get_internships(
    db: Session = Depends(get_db)
):
    internships = db.query(Internship).all()

    return internships


# Get internship details
@app.get("/internships/{internship_id}")
def get_internship(
    internship_id: int,
    db: Session = Depends(get_db)
):
    internship = (
        db.query(Internship)
        .filter(Internship.id == internship_id)
        .first()
    )

    if internship is None:
        raise HTTPException(
            status_code=404,
            detail="Internship not found"
        )

    return internship


# Save Internship
@app.post("/student/saved-internships")
def save_internship(
    user_id: int,
    internship_id: int,
    db: Session = Depends(get_db)
):
    # Check student exists
    user = (
        db.query(User)
        .filter(User.id == user_id)
        .first()
    )

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    if user.role != "student":
        raise HTTPException(
            status_code=403,
            detail="Only students can save internships"
        )

    # Check internship exists
    internship = (
        db.query(Internship)
        .filter(Internship.id == internship_id)
        .first()
    )

    if internship is None:
        raise HTTPException(
            status_code=404,
            detail="Internship not found"
        )

    # Check if already saved
    existing = (
        db.query(SavedInternship)
        .filter(
            SavedInternship.user_id == user_id,
            SavedInternship.internship_id == internship_id
        )
        .first()
    )

    if existing:
        raise HTTPException(
            status_code=400,
            detail="Internship already saved"
        )

    saved = SavedInternship(
        user_id=user_id,
        internship_id=internship_id
    )

    db.add(saved)
    db.commit()
    db.refresh(saved)

    return {
        "message": "Internship saved successfully",
        "user_id": user_id,
        "internship_id": internship_id
    }


# Get Saved Internships
@app.get(
    "/student/saved-internships",
    response_model=list[SavedInternshipResponse]
)
def get_saved_internships(
    user_id: int,
    db: Session = Depends(get_db)
):
    # Check student exists
    user = (
        db.query(User)
        .filter(User.id == user_id)
        .first()
    )

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    if user.role != "student":
        raise HTTPException(
            status_code=403,
            detail="Only students can view saved internships"
        )

    saved_internships = (
        db.query(SavedInternship)
        .filter(SavedInternship.user_id == user_id)
        .all()
    )

    return saved_internships


# Remove Saved Internship
@app.delete("/student/saved-internships")
def remove_saved_internship(
    user_id: int,
    internship_id: int,
    db: Session = Depends(get_db)
):
    saved = (
        db.query(SavedInternship)
        .filter(
            SavedInternship.user_id == user_id,
            SavedInternship.internship_id == internship_id
        )
        .first()
    )

    if saved is None:
        raise HTTPException(
            status_code=404,
            detail="Saved internship not found"
        )

    db.delete(saved)
    db.commit()

    return {
        "message": "Internship removed from saved list",
        "user_id": user_id,
        "internship_id": internship_id
    }


# Apply for Internship
@app.post("/student/applications")
def apply_for_internship(
    user_id: int,
    internship_id: int,
    db: Session = Depends(get_db)
):
    # Check student exists
    user = (
        db.query(User)
        .filter(User.id == user_id)
        .first()
    )

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    # Only students can apply
    if user.role != "student":
        raise HTTPException(
            status_code=403,
            detail="Only students can apply for internships"
        )

    # Check internship exists
    internship = (
        db.query(Internship)
        .filter(Internship.id == internship_id)
        .first()
    )

    if internship is None:
        raise HTTPException(
            status_code=404,
            detail="Internship not found"
        )

    # Check if already applied
    existing_application = (
        db.query(InternshipApplication)
        .filter(
            InternshipApplication.user_id == user_id,
            InternshipApplication.internship_id == internship_id
        )
        .first()
    )

    if existing_application:
        raise HTTPException(
            status_code=400,
            detail="Already applied for this internship"
        )

    application = InternshipApplication(
        user_id=user_id,
        internship_id=internship_id,
        status="applied"
    )

    db.add(application)
    db.commit()
    db.refresh(application)

    return {
        "message": "Application submitted successfully",
        "application_id": application.id,
        "user_id": user_id,
        "internship_id": internship_id,
        "status": application.status
    }


# Get Student Applications
@app.get("/student/applications")
def get_student_applications(
    user_id: int,
    db: Session = Depends(get_db)
):
    # Check student exists
    user = (
        db.query(User)
        .filter(User.id == user_id)
        .first()
    )

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    if user.role != "student":
        raise HTTPException(
            status_code=403,
            detail="Only students can view applications"
        )

    applications = (
        db.query(InternshipApplication)
        .filter(
            InternshipApplication.user_id == user_id
        )
        .all()
    )

    return applications


# Withdraw Internship Application
@app.delete("/student/applications/{application_id}")
def withdraw_application(
    application_id: int,
    user_id: int,
    db: Session = Depends(get_db)
):
    # Check student exists
    user = (
        db.query(User)
        .filter(User.id == user_id)
        .first()
    )

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    if user.role != "student":
        raise HTTPException(
            status_code=403,
            detail="Only students can withdraw applications"
        )

    # Find application
    application = (
        db.query(InternshipApplication)
        .filter(
            InternshipApplication.id == application_id,
            InternshipApplication.user_id == user_id
        )
        .first()
    )

    if application is None:
        raise HTTPException(
            status_code=404,
            detail="Application not found"
        )

    db.delete(application)
    db.commit()

    return {
        "message": "Application withdrawn successfully",
        "application_id": application_id
    }


# Get Application Status
@app.get("/student/applications/{application_id}")
def get_application_status(
    application_id: int,
    user_id: int,
    db: Session = Depends(get_db)
):
    application = (
        db.query(InternshipApplication)
        .filter(
            InternshipApplication.id == application_id,
            InternshipApplication.user_id == user_id
        )
        .first()
    )

    if application is None:
        raise HTTPException(
            status_code=404,
            detail="Application not found"
        )

    return {
        "application_id": application.id,
        "user_id": application.user_id,
        "internship_id": application.internship_id,
        "status": application.status,
        "applied_at": application.applied_at
    }


# Get Internship Progress
@app.get("/student/internship-progress")
def get_internship_progress(
    user_id: int,
    internship_id: int,
    db: Session = Depends(get_db)
):
    # Check student exists
    user = (
        db.query(User)
        .filter(User.id == user_id)
        .first()
    )

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    if user.role != "student":
        raise HTTPException(
            status_code=403,
            detail="Only students can view internship progress"
        )

    progress = (
        db.query(InternshipProgress)
        .filter(
            InternshipProgress.user_id == user_id,
            InternshipProgress.internship_id == internship_id
        )
        .first()
    )

    if progress is None:
        raise HTTPException(
            status_code=404,
            detail="Internship progress not found"
        )

    return progress


# Start Internship Progress
@app.post(
    "/student/internship-progress",
    response_model=InternshipProgressResponse
)
def start_internship_progress(
    user_id: int,
    internship_id: int,
    db: Session = Depends(get_db)
):
    # Check student exists
    user = (
        db.query(User)
        .filter(User.id == user_id)
        .first()
    )

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    if user.role != "student":
        raise HTTPException(
            status_code=403,
            detail="Only students can start internship progress"
        )

    # Check internship exists
    internship = (
        db.query(Internship)
        .filter(Internship.id == internship_id)
        .first()
    )

    if internship is None:
        raise HTTPException(
            status_code=404,
            detail="Internship not found"
        )

    # Check student has applied
    application = (
        db.query(InternshipApplication)
        .filter(
            InternshipApplication.user_id == user_id,
            InternshipApplication.internship_id == internship_id
        )
        .first()
    )

    if application is None:
        raise HTTPException(
            status_code=400,
            detail="Student has not applied for this internship"
        )

    # Check if progress already exists
    existing_progress = (
        db.query(InternshipProgress)
        .filter(
            InternshipProgress.user_id == user_id,
            InternshipProgress.internship_id == internship_id
        )
        .first()
    )

    if existing_progress:
        raise HTTPException(
            status_code=400,
            detail="Internship progress already exists"
        )

    progress = InternshipProgress(
        user_id=user_id,
        internship_id=internship_id,
        progress=0,
        status="not_started"
    )

    db.add(progress)
    db.commit()
    db.refresh(progress)

    return progress


# Update Internship Progress
@app.put("/student/internship-progress")
def update_internship_progress(
    user_id: int,
    internship_id: int,
    progress_value: int,
    status: str,
    db: Session = Depends(get_db)
):
    # Check student exists
    user = (
        db.query(User)
        .filter(User.id == user_id)
        .first()
    )

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    if user.role != "student":
        raise HTTPException(
            status_code=403,
            detail="Only students can update internship progress"
        )

    # Validate progress
    if progress_value < 0 or progress_value > 100:
        raise HTTPException(
            status_code=400,
            detail="Progress must be between 0 and 100"
        )

    # Find progress record
    progress = (
        db.query(InternshipProgress)
        .filter(
            InternshipProgress.user_id == user_id,
            InternshipProgress.internship_id == internship_id
        )
        .first()
    )

    if progress is None:
        raise HTTPException(
            status_code=404,
            detail="Internship progress not found"
        )

    # Validate status
    allowed_statuses = [
        "not_started",
        "ongoing",
        "completed"
    ]

    if status not in allowed_statuses:
        raise HTTPException(
            status_code=400,
            detail="Invalid status"
        )

    progress.progress = progress_value
    progress.status = status

    db.commit()
    db.refresh(progress)

    return {
        "message": "Internship progress updated successfully",
        "user_id": user_id,
        "internship_id": internship_id,
        "progress": progress.progress,
        "status": progress.status
    }


# Get Student Deadlines
@app.get(
    "/student/deadlines",
    response_model=list[StudentDeadlineResponse]
)
def get_student_deadlines(
    user_id: int,
    db: Session = Depends(get_db)
):
    # Check student exists
    user = (
        db.query(User)
        .filter(User.id == user_id)
        .first()
    )

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    if user.role != "student":
        raise HTTPException(
            status_code=403,
            detail="Only students can view deadlines"
        )

    deadlines = (
        db.query(StudentDeadline)
        .filter(StudentDeadline.user_id == user_id)
        .all()
    )

    return deadlines


# Create Student Deadline
@app.post("/student/deadlines")
def create_student_deadline(
    user_id: int,
    internship_id: int,
    title: str,
    deadline: str,
    description: str | None = None,
    db: Session = Depends(get_db)
):
    # Check student exists
    user = (
        db.query(User)
        .filter(User.id == user_id)
        .first()
    )

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    if user.role != "student":
        raise HTTPException(
            status_code=403,
            detail="Only students can create deadlines"
        )

    # Check internship exists
    internship = (
        db.query(Internship)
        .filter(Internship.id == internship_id)
        .first()
    )

    if internship is None:
        raise HTTPException(
            status_code=404,
            detail="Internship not found"
        )

    deadline_record = StudentDeadline(
        user_id=user_id,
        internship_id=internship_id,
        title=title,
        deadline=deadline,
        description=description
    )

    db.add(deadline_record)
    db.commit()
    db.refresh(deadline_record)

    return {
        "message": "Deadline created successfully",
        "deadline_id": deadline_record.id,
        "user_id": user_id,
        "internship_id": internship_id,
        "title": deadline_record.title,
        "deadline": deadline_record.deadline,
        "description": deadline_record.description
    }


# Delete Student Deadline
@app.delete("/student/deadlines/{deadline_id}")
def delete_student_deadline(
    deadline_id: int,
    user_id: int,
    db: Session = Depends(get_db)
):
    deadline_record = (
        db.query(StudentDeadline)
        .filter(
            StudentDeadline.id == deadline_id,
            StudentDeadline.user_id == user_id
        )
        .first()
    )

    if deadline_record is None:
        raise HTTPException(
            status_code=404,
            detail="Deadline not found"
        )

    db.delete(deadline_record)
    db.commit()

    return {
        "message": "Deadline deleted successfully",
        "deadline_id": deadline_id
    }


# Student Dashboard
@app.get(
    "/student/dashboard",
    response_model=StudentDashboardResponse
)
def get_student_dashboard(
    user_id: int,
    db: Session = Depends(get_db)
):
    # Check student exists
    user = (
        db.query(User)
        .filter(User.id == user_id)
        .first()
    )

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    if user.role != "student":
        raise HTTPException(
            status_code=403,
            detail="Only students can access student dashboard"
        )

    # Get profile
    profile = (
        db.query(StudentProfile)
        .filter(StudentProfile.user_id == user_id)
        .first()
    )

    # Get applications
    applications = (
        db.query(InternshipApplication)
        .filter(InternshipApplication.user_id == user_id)
        .all()
    )

    # Get saved internships
    saved_internships = (
        db.query(SavedInternship)
        .filter(SavedInternship.user_id == user_id)
        .all()
    )

    # Get deadlines
    deadlines = (
        db.query(StudentDeadline)
        .filter(StudentDeadline.user_id == user_id)
        .all()
    )

    # Get progress
    progress = (
        db.query(InternshipProgress)
        .filter(InternshipProgress.user_id == user_id)
        .all()
    )

    return {
        "user": {
            "id": user.id,
            "email": user.email,
            "role": user.role
        },
        "profile": profile,
        "applications": applications,
        "saved_internships": saved_internships,
        "deadlines": deadlines,
        "progress": progress
    }


# Student Profile Completion
@app.get("/student/profile/completion/{user_id}")
def get_profile_completion(
    user_id: int,
    db: Session = Depends(get_db)
):
    # Check student exists
    user = (
        db.query(User)
        .filter(User.id == user_id)
        .first()
    )

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    if user.role != "student":
        raise HTTPException(
            status_code=403,
            detail="Only students can check profile completion"
        )

    # Get profile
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

    fields = [
        profile.full_name,
        profile.phone,
        profile.college,
        profile.department,
        profile.year,
        profile.cgpa,
        profile.skills,
        profile.github,
        profile.linkedin,
        profile.resume
    ]

    completed_fields = sum(
        1 for field in fields
        if field is not None and str(field).strip() != ""
    )

    total_fields = len(fields)

    percentage = int(
        (completed_fields / total_fields) * 100
    )

    return {
        "user_id": user_id,
        "completed_fields": completed_fields,
        "total_fields": total_fields,
        "completion_percentage": percentage
    }


# Search Internships by Company
@app.get("/internships/search/company")
def search_internships(
    company: str,
    db: Session = Depends(get_db)
):
    internships = (
        db.query(Internship)
        .filter(Internship.company.ilike(f"%{company}%"))
        .all()
    )

    return internships


# Search Internships by Location
@app.get("/internships/search/location")
def search_internships_by_location(
    location: str,
    db: Session = Depends(get_db)
):
    internships = (
        db.query(Internship)
        .filter(Internship.location.ilike(f"%{location}%"))
        .all()
    )

    return internships


# Search Internships by Mode
@app.get("/internships/search/mode")
def search_internships_by_mode(
    mode: str,
    db: Session = Depends(get_db)
):
    allowed_modes = [
        "remote",
        "on-site",
        "hybrid"
    ]

    mode = mode.strip().lower()

    if mode not in allowed_modes:
        raise HTTPException(
            status_code=400,
            detail="Invalid internship mode"
        )

    internships = (
        db.query(Internship)
        .filter(Internship.mode.ilike(mode))
        .all()
    )

    return internships


# ============================================================
# TEACHER ENDPOINTS
# ============================================================

@app.get(
    "/teacher/profile/{user_id}",
    response_model=TeacherProfileResponse
)
def get_teacher_profile(
    user_id: int,
    db: Session = Depends(get_db)
):
    profile = (
        db.query(TeacherProfile)
        .filter(TeacherProfile.user_id == user_id)
        .first()
    )

    if profile is None:
        raise HTTPException(
            status_code=404,
            detail="Teacher profile not found"
        )

    return profile


@app.get("/teacher/students")
def get_all_students(
    db: Session = Depends(get_db)
):
    students = (
        db.query(StudentProfile).all()
    )

    return {
        "total_Students": len(students),
        "students": students
    }


@app.get("/teacher/student/{user_id}")
def get_student_by_id(
    user_id: int,
    db: Session = Depends(get_db)
):
    student = (
        db.query(StudentProfile)
        .filter(
            StudentProfile.user_id == user_id
        )
        .first()
    )

    if student is None:
        raise HTTPException(
            status_code=404,
            detail="Student not found"
        )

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
        .filter(
            CertificateSubmission.id == certificate_id
        )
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
    total_students = (
        db.query(StudentProfile).count()
    )

    total_internships = (
        db.query(InternshipRecord).count()
    )

    total_certificates = (
        db.query(CertificateSubmission).count()
    )

    total_projects = (
        db.query(ProjectSubmission).count()
    )

    pending_certificates = (
        db.query(CertificateSubmission)
        .filter(
            CertificateSubmission.status == "pending"
        )
        .count()
    )

    pending_projects = (
        db.query(ProjectSubmission)
        .filter(
            ProjectSubmission.status == "pending"
        )
        .count()
    )

    return {
        "total_students": total_students,
        "total_internships": total_internships,
        "total_certificates": total_certificates,
        "total_projects": total_projects,
        "pending_certificates": pending_certificates,
        "pending_projects": pending_projects
    }

# Delete Student Profile

# Search Internships by Mode




@app.get("/teacher/profile/{user_id}", response_model=TeacherProfileResponse)
def get_teacher_profile(
    user_id: int,
    db: Session = Depends(get_db)
):
    profile = (
        db.query(TeacherProfile)
        .filter(TeacherProfile.user_id == user_id)
        .first()
    )

    if profile is None:
        raise HTTPException(
            status_code=404,
            detail="Teacher profile not found"
        )

    return profile


@app.get("/teacher/students")
def get_all_students(db: Session = Depends(get_db)):
    students = db.query(StudentProfile).all()

    return {
        "total_Students": len(students),
        "students": students
    }


@app.get("/teacher/student/{user_id}")
def get_student_by_id(
    user_id: int,
    db: Session = Depends(get_db)
):
    student = (
        db.query(StudentProfile)
        .filter(StudentProfile.user_id == user_id)
        .first()
    )

    if student is None:
        raise HTTPException(
            status_code=404,
            detail="Student not found"
        )

    return student


@app.get("/teacher/internships")
def get_teacher_internships(
    db: Session = Depends(get_db)
):
    internships = db.query(InternshipRecord).all()

    return {
        "total_internships": len(internships),
        "internships": internships
    }


@app.get("/teacher/certificates")
def get_teacher_certificates(
    db: Session = Depends(get_db)
):
    certificates = db.query(CertificateSubmission).all()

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
    projects = db.query(ProjectSubmission).all()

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
    total_certificates = db.query(CertificateSubmission).count()
    total_projects = db.query(ProjectSubmission).count()

    pending_certificates = (
        db.query(CertificateSubmission)
        .filter(CertificateSubmission.status == "pending")
        .count()
    )

    pending_projects = (
        db.query(ProjectSubmission)
        .filter(ProjectSubmission.status == "pending")
        .count()
    )

    return {
        "total_students": total_students,
        "total_internships": total_internships,
        "total_certificates": total_certificates,
        "total_projects": total_projects,
        "pending_certificates": pending_certificates,
        "pending_projects": pending_projects
    }