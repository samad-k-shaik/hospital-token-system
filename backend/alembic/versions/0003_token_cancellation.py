"""Add patient token cancellation fields."""
from alembic import op
import sqlalchemy as sa

revision = "0003_token_cancellation"
down_revision = "0002_staff_users"
branch_labels = None
depends_on = None

def upgrade():
    op.add_column("tokens", sa.Column("cancellation_code", sa.String(length=64), nullable=True))
    op.add_column("tokens", sa.Column("cancelled_at", sa.DateTime(timezone=True), nullable=True))
    op.create_unique_constraint("uq_tokens_cancellation_code", "tokens", ["cancellation_code"])

def downgrade():
    op.drop_constraint("uq_tokens_cancellation_code", "tokens", type_="unique")
    op.drop_column("tokens", "cancelled_at")
    op.drop_column("tokens", "cancellation_code")
