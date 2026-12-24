"""Create the initial hospital token tables."""
from alembic import op
import sqlalchemy as sa

revision = "0001_initial_tables"
down_revision = None
branch_labels = None
depends_on = None

def upgrade() -> None:
    op.create_table("hospitals", sa.Column("id", sa.Integer(), primary_key=True), sa.Column("hospital_id", sa.String(20), nullable=False), sa.Column("name", sa.String(150), nullable=False), sa.Column("city", sa.String(100), nullable=False), sa.Column("phone", sa.String(30), nullable=False), sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False), sa.UniqueConstraint("hospital_id"))
    op.create_index("ix_hospitals_hospital_id", "hospitals", ["hospital_id"])
    op.create_table("doctors", sa.Column("id", sa.Integer(), primary_key=True), sa.Column("hospital_ref", sa.Integer(), sa.ForeignKey("hospitals.id", ondelete="CASCADE"), nullable=False), sa.Column("name", sa.String(120), nullable=False), sa.Column("department", sa.String(100), nullable=False), sa.Column("available_from", sa.Time(), nullable=False), sa.Column("available_to", sa.Time(), nullable=False), sa.Column("daily_token_limit", sa.Integer(), nullable=False), sa.Column("is_available", sa.Boolean(), server_default=sa.text("true"), nullable=False))
    op.create_index("ix_doctors_hospital_ref", "doctors", ["hospital_ref"])
    op.create_table("patients", sa.Column("id", sa.Integer(), primary_key=True), sa.Column("name", sa.String(120), nullable=False), sa.Column("phone", sa.String(30), nullable=False), sa.Column("age", sa.Integer(), nullable=False))
    op.create_table("tokens", sa.Column("id", sa.Integer(), primary_key=True), sa.Column("hospital_ref", sa.Integer(), sa.ForeignKey("hospitals.id", ondelete="CASCADE"), nullable=False), sa.Column("doctor_ref", sa.Integer(), sa.ForeignKey("doctors.id", ondelete="CASCADE"), nullable=False), sa.Column("patient_ref", sa.Integer(), sa.ForeignKey("patients.id", ondelete="CASCADE"), nullable=False), sa.Column("token_date", sa.Date(), nullable=False), sa.Column("token_number", sa.Integer(), nullable=False), sa.Column("status", sa.String(20), server_default="booked", nullable=False), sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False), sa.UniqueConstraint("doctor_ref", "token_date", "token_number", name="uq_token_number_per_doctor_day"))
    for column in ("hospital_ref", "doctor_ref", "patient_ref"):
        op.create_index(f"ix_tokens_{column}", "tokens", [column])

def downgrade() -> None:
    op.drop_table("tokens")
    op.drop_table("patients")
    op.drop_table("doctors")
    op.drop_index("ix_hospitals_hospital_id", table_name="hospitals")
    op.drop_table("hospitals")
