from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

# seessionmaker is a factory for creating new Session objects. It is used to manage the database connection and transactions.

db_url = "postgresql://postgres:12345@localhost:5432/akashraajputh"  # for postgresql database

engine = create_engine(db_url)

session = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)