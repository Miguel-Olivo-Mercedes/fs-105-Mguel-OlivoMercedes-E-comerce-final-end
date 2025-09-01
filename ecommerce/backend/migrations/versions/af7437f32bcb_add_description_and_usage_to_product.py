"""add description and usage to Product"""

from alembic import op
import sqlalchemy as sa

# Alembic identifiers
revision = 'af7437f32bcb'
down_revision = 'd05e6eccdac5'
branch_labels = None
depends_on = None

def upgrade():
    # Solo tocar la tabla product
    with op.batch_alter_table('product', schema=None) as batch_op:
        batch_op.add_column(sa.Column('description', sa.Text(), nullable=True))
        batch_op.add_column(sa.Column('usage', sa.Text(), nullable=True))

def downgrade():
    with op.batch_alter_table('product', schema=None) as batch_op:
        batch_op.drop_column('usage')
        batch_op.drop_column('description')
