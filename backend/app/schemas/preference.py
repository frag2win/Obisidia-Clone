from datetime import datetime
from typing import Literal, Optional
from pydantic import BaseModel

TaskPriority = Literal["low", "medium", "high"]


class PreferenceUpdate(BaseModel):
    theme: Optional[str] = None
    compact_mode: Optional[bool] = None
    default_task_priority: Optional[TaskPriority] = None
    daily_digest_enabled: Optional[bool] = None


class PreferenceOut(BaseModel):
    id: str
    owner_id: str
    theme: str = "light"
    compact_mode: bool = False
    default_task_priority: TaskPriority = "medium"
    daily_digest_enabled: bool = True
    updated_at: datetime
