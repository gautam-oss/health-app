from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.models.doctor import Doctor

router = APIRouter(prefix="/doctors", tags=["doctors"])

@router.get("/")
def list_doctors(db: Session = Depends(get_db)):
    return db.query(Doctor).filter(Doctor.available == 1).all()
