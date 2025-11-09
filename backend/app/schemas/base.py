from datetime import datetime

from pydantic import BaseModel


class APIModel(BaseModel):
    class Config:
        orm_mode = True
        from_attributes = True


class TimestampedModel(APIModel):
    created_at: datetime
