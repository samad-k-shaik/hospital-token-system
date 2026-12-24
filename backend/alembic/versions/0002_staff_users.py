"""Add staff login accounts."""
from alembic import op
import sqlalchemy as sa
revision="0002_staff_users"; down_revision="0001_initial_tables"; branch_labels=None; depends_on=None
def upgrade():
    op.create_table("staff_users",sa.Column("id",sa.Integer(),primary_key=True),sa.Column("hospital_ref",sa.Integer(),sa.ForeignKey("hospitals.id",ondelete="CASCADE"),nullable=False),sa.Column("email",sa.String(255),nullable=False),sa.Column("password_hash",sa.String(255),nullable=False),sa.Column("created_at",sa.DateTime(timezone=True),server_default=sa.func.now(),nullable=False),sa.UniqueConstraint("email"))
    op.create_index("ix_staff_users_hospital_ref","staff_users",["hospital_ref"]); op.create_index("ix_staff_users_email","staff_users",["email"])
def downgrade():
    op.drop_index("ix_staff_users_email",table_name="staff_users"); op.drop_index("ix_staff_users_hospital_ref",table_name="staff_users"); op.drop_table("staff_users")
