from sqlalchemy import Column, Integer, String
from database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    password = Column(String, nullable=False)
    role = Column(String, nullable=False)


class StudentProfile(Base):
    __tablename__ = "student_profiles"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        unique=True,
        nullable=False
    )

    full_name = Column(String, nullable=True)
    phone = Column(String, nullable=True)
    college = Column(String, nullable=True)
    department = Column(String, nullable=True)
    year = Column(String, nullable=True)
    cgpa = Column(String, nullable=True)
    skills = Column(String, nullable=True)
    github = Column(String, nullable=True)
    linkedin = Column(String, nullable=True)
    resume = Column(String, nullable=True)

class Internship(Base):
    __tablename__ = "internships"

    id = Column(Integer, primary_key=True, index=True)

    company = Column(String, nullable=False)
    title = Column(String, nullable=False)
    description = Column(String, nullable=True)
    location = Column(String, nullable=True)
    mode = Column(String, nullable=True)
    duration = Column(String, nullable=True)
    stipend = Column(String, nullable=True)
    skills_required = Column(String, nullable=True)
    deadline = Column(String, nullable=True)


class SavedInternship(Base):
    __tablename__ = "saved_internships"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, nullable=False)
    internship_id = Column(Integer, nullable=False)


class InternshipApplication(Base):
    __tablename__ = "internship_applications"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, nullable=False)
    internship_id = Column(Integer, nullable=False)


class TeacherProfile(Base):
    __tablename__ = "teacher_profiles"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    user_id = Column(Integer)
    full_name = Column(String, nullable=True)
    phone = Column(String, nullable=True)
    college = Column(String, nullable=True)
    department = Column(String, nullable=True)
    designation = Column(String, nullable=True)
    employee_id = Column(Integer, nullable=True)
    subjects = Column(String, nullable=True)


class InternshipRecord(Base):
    __tablename__ = "internship_records"

    id = Column(
        Integer,
        primary_key=True,
        index=True,
        autoincrement=True
    )

    student_id = Column(Integer, nullable=False)

    company = Column(String, nullable=True)
    role = Column(String, nullable=True)
    domain = Column(String, nullable=True)
    start_date = Column(String, nullable=True)
    end_date = Column(String, nullable=True)
    duration = Column(String, nullable=True)
    mode = Column(String, nullable=True)
    status = Column(String, nullable=True)
    stipend = Column(String, nullable=True)
    supervisor_name = Column(String, nullable=True)
    supervisor_feedback = Column(String, nullable=True)


class CertificateSubmission(Base):
    __tablename__ = "certificate_submissions"

    id = Column(
        Integer,
        primary_key=True,
        index=True,
        autoincrement=True
    )

    student_id = Column(Integer, nullable=False)
    internship_id = Column(Integer, nullable=True)

    certificate_url = Column(String, nullable=True)
    submitted_at = Column(String, nullable=True)

    status = Column(
        String,
        nullable=False,
        default="applied"
    )

    applied_at = Column(
        String,
        nullable=True
    )


class InternshipProgress(Base):
    __tablename__ = "internship_progress"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, nullable=False)
    internship_id = Column(Integer, nullable=False)

    progress = Column(Integer, nullable=False, default=0)
    status = Column(String, nullable=False, default="not_started")


class StudentDeadline(Base):
    __tablename__ = "student_deadlines"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, nullable=False)
    internship_id = Column(Integer, nullable=False)

    title = Column(String, nullable=False)
    deadline = Column(String, nullable=False)
    description = Column(String, nullable=True)


class ProjectSubmission(Base):
    __tablename__ = "project_submissions"

    id = Column(
        Integer,
        primary_key=True,
        index=True,
        autoincrement=True
    )

    student_id = Column(Integer, nullable=False)
    internship_id = Column(Integer, nullable=True)

    title = Column(String, nullable=False)
    description = Column(String, nullable=True)

    github_url = Column(String, nullable=True)
    project_url = Column(String, nullable=True)
    report_url = Column(String, nullable=True)

    submitted_at = Column(String, nullable=True)

    status = Column(
        String,
        nullable=False,
        default="pending"
    )

    teacher_feedback = Column(String, nullable=True)
    default="applied"
    

    applied_at = Column(
        String,
        nullable=True
    )


class InternshipProgress(Base):
    __tablename__ = "internship_progress"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, nullable=False)
    internship_id = Column(Integer, nullable=False)

    progress = Column(Integer, nullable=False, default=0)
    status = Column(String, nullable=False, default="not_started")


class StudentDeadline(Base):
    __tablename__ = "student_deadlines"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, nullable=False)
    internship_id = Column(Integer, nullable=False)

    title = Column(String, nullable=False)
    deadline = Column(String, nullable=False)
    description = Column(String, nullable=True)


class ProjectSubmission(Base):
    __tablename__ = "project_submissions"

    id = Column(
        Integer,
        primary_key=True,
        index=True,
        autoincrement=True
    )

    student_id = Column(Integer, nullable=False)
    internship_id = Column(Integer, nullable=True)

    title = Column(String, nullable=False)
    description = Column(String, nullable=True)

    github_url = Column(String, nullable=True)
    project_url = Column(String, nullable=True)
    report_url = Column(String, nullable=True)

    submitted_at = Column(String, nullable=True)

    status = Column(
        String,
        nullable=False,
        default="pending"
    )

    teacher_feedback = Column(String, nullable=True)