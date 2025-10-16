from fastapi import APIRouter

router = APIRouter(prefix="/uploads", tags=["uploads"])


@router.get("/")
async def get_uploads():
    return {"uploads": []}
