from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from apps.api.core.db import get_db
from apps.api.models import Brand

router = APIRouter(prefix="/brands", tags=["brands"])


@router.get("")
def list_brands(db: Session = Depends(get_db)):
    brands = db.query(Brand).order_by(Brand.name).all()
    if not brands:
        raise HTTPException(status_code=503, detail="Brand knowledge has not been initialized.")
    return [
        {"brand_id": str(b.id), "name": b.name, "slug": b.slug, "description": b.description}
        for b in brands
    ]
