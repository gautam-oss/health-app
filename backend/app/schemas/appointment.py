from pydantic import BaseModel
from datetime import datetime

class AppointmentCreate(BaseModel):
    doctor_id: int
    scheduled_at: datetime
    notes: str | None = None

class AppointmentOut(BaseModel):
    id: int
    user_id: int
    doctor_id: int
    scheduled_at: datetime
    status: str
    notes: str | None = None
    created_at: datetime

    class Config:
        from_attributes = True
