"""Staff account table owned by the auth module."""
from datetime import datetime
from sqlalchemy import DateTime, ForeignKey, String, func
from sqlalchemy.orm import Mapped, mapped_column
from app.core.database import Base
class StaffUser(Base):
    __tablename__="staff_users"
    id:Mapped[int]=mapped_column(primary_key=True); hospital_ref:Mapped[int]=mapped_column(ForeignKey("hospitals.id",ondelete="CASCADE"),nullable=False,index=True); email:Mapped[str]=mapped_column(String(255),unique=True,index=True,nullable=False); password_hash:Mapped[str]=mapped_column(String(255),nullable=False); created_at:Mapped[datetime]=mapped_column(DateTime(timezone=True),server_default=func.now(),nullable=False)
