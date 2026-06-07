from sqlalchemy import Column, Integer, String, Float
from app.db.database import Base

class Doctor(Base):
    __tablename__ = "doctors"

    id             = Column(Integer, primary_key=True, index=True)
    full_name      = Column(String, nullable=False)
    specialization = Column(String, nullable=False)
    experience_years = Column(Integer, default=0)
    rating         = Column(Float, default=0.0)
    available      = Column(Integer, default=1)
