"""Database queries for staff users."""
from sqlalchemy import select
from .models import StaffUser
def get_by_email(db,email): return db.scalar(select(StaffUser).where(StaffUser.email==email.lower()))
def create(db,hospital_ref,email,password_hash):
    user=StaffUser(hospital_ref=hospital_ref,email=email.lower(),password_hash=password_hash); db.add(user); db.flush(); return user
