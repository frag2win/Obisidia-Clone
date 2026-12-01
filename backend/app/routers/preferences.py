from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException
from app.db.mongo import get_db
from app.dependencies import get_current_user
from app.schemas.preference import PreferenceOut, PreferenceUpdate

router = APIRouter(prefix="/api/preferences", tags=["Preferences"])


def serialize_preference(doc: dict) -> PreferenceOut:
    return PreferenceOut(
        id=str(doc["_id"]),
        owner_id=doc["owner_id"],
        theme=doc.get("theme", "light"),
        compact_mode=doc.get("compact_mode", False),
        default_task_priority=doc.get("default_task_priority", "medium"),
        daily_digest_enabled=doc.get("daily_digest_enabled", True),
        updated_at=doc["updated_at"],
    )


@router.get("", response_model=PreferenceOut)
async def get_preferences(current_user: dict = Depends(get_current_user)):
    db = get_db()
    now = datetime.now(timezone.utc)
    doc = await db.preferences.find_one_and_update(
        {"owner_id": current_user["id"]},
        {
            "$setOnInsert": {
                "owner_id": current_user["id"],
                "theme": "light",
                "compact_mode": False,
                "default_task_priority": "medium",
                "daily_digest_enabled": True,
                "updated_at": now,
            }
        },
        upsert=True,
        return_document=True,
    )
    return serialize_preference(doc)


@router.patch("", response_model=PreferenceOut)
async def update_preferences(
    payload: PreferenceUpdate,
    current_user: dict = Depends(get_current_user),
):
    db = get_db()
    updates = {k: v for k, v in payload.model_dump(exclude_unset=True).items()}
    if not updates:
        raise HTTPException(status_code=400, detail="No fields provided for update.")
    updates["updated_at"] = datetime.now(timezone.utc)

    doc = await db.preferences.find_one_and_update(
        {"owner_id": current_user["id"]},
        {"$set": updates},
        upsert=True,
        return_document=True,
    )
    return serialize_preference(doc)
