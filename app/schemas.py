from datetime import date, datetime
from typing import Optional

from pydantic import BaseModel, Field


class BookingCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    phone: str = Field(min_length=8, max_length=20)
    service: str = Field(min_length=2, max_length=100)
    preferred_date: Optional[date] = None
    details: Optional[str] = Field(default=None, max_length=2000)


class BookingOut(BookingCreate):
    id: int
    status: str
    created_at: datetime

    class Config:
        from_attributes = True
