from datetime import datetime
from pydantic import BaseModel, Field


class MessageItem(BaseModel):
    role: str
    content: str
    created_at: str


class ConversationCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=160)
    messages: list[MessageItem] = Field(default_factory=list)


class ConversationOut(BaseModel):
    id: str
    title: str
    messages: list[MessageItem]
    owner_id: str
    created_at: datetime
