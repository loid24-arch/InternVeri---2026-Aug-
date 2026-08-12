from pydantic import BaseModel, EmailStr
from typing import Optional


class RegisterRequest(BaseModel):
    email: EmailStr
    password: str
    role: str


class LoginRequest(BaseModel):
    email: EmailStr
    password: str
    role: str


class StudentProfileCreate(BaseModel):
    user_id: int
    full_name: Optional[str] = None
    phone: Optional[str] = None
    college: Optional[str] = None
    department: Optional[str] = None
    year: Optional[str] = None
    cgpa: Optional[str] = None
    skills: Optional[str] = None
    github: Optional[str] = None
    linkedin: Optional[str] = None
    resume: Optional[str] = None


class StudentProfileResponse(BaseModel):
    id: int
    user_id: int
    full_name: Optional[str] = None
    phone: Optional[str] = None
    college: Optional[str] = None
    department: Optional[str] = None
    year: Optional[str] = None
    cgpa: Optional[str] = None
    skills: Optional[str] = None
    github: Optional[str] = None
    linkedin: Optional[str] = None
    resume: Optional[str] = None



class StudentProfileUpdate(BaseModel):
    full_name: str | None = None
    phone: str | None = None
    college: str | None = None
    department: str | None = None
    year: str | None = None
    cgpa: str | None = None
    skills: str | None = None
    github: str | None = None
    linkedin: str | None = None
    resume: str | None = None


    class Config:
            from_attributes = True


# Saved Internship
class SavedInternshipResponse(BaseModel):
    id: int
    user_id: int
    internship_id: int

    class Config:
        from_attributes = True


# Internship Application
class InternshipApplicationResponse(BaseModel):
    id: int
    user_id: int
    internship_id: int
    status: str
    applied_at: str | None = None

    class Config:
        from_attributes = True


# Internship Progress
class InternshipProgressResponse(BaseModel):
    id: int
    user_id: int
    internship_id: int
    progress: int
    status: str

    class Config:
        from_attributes = True


# Student Deadline
class StudentDeadlineResponse(BaseModel):
    id: int
    user_id: int
    internship_id: int
    title: str
    deadline: str
    description: str | None = None

    class Config:
        from_attributes = True


class StudentDashboardResponse(BaseModel):
    user: dict
    profile: StudentProfileResponse | None = None
    applications: list[InternshipApplicationResponse]
    saved_internships: list[SavedInternshipResponse]
    deadlines: list[StudentDeadlineResponse]
    progress: list[InternshipProgressResponse]


class TeacherProfileCreate(BaseModel):
    user_id: int
    full_name: Optional[str] = None
    phone: Optional[str] = None
    college: Optional[str] = None
    department: Optional[str] = None
    designation: Optional[str] = None
    employee_id: Optional[int] = None
    subjects: Optional[str] = None


class TeacherProfileResponse(BaseModel):
    id: int
    user_id: int
    full_name: Optional[str] = None
    phone: Optional[str] = None
    college: Optional[str] = None
    department: Optional[str] = None
    designation: Optional[str] = None
    employee_id: Optional[int] = None
    subjects: Optional[str] = None

    class Config:
        from_attributes = True