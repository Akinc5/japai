"""Resolve a requested brand without silently substituting another brand."""
import uuid
from typing import Optional, Union

from sqlalchemy import func
from sqlalchemy.orm import Session
from apps.api.models import Brand


def get_or_resolve_brand(db: Session, brand_identifier: Optional[Union[str, uuid.UUID]] = None) -> Optional[Brand]:
    value = str(brand_identifier).strip() if brand_identifier is not None else ""
    if not value:
        return db.query(Brand).filter_by(slug="jade").first() or db.query(Brand).order_by(Brand.slug).first()
    try:
        identifier = uuid.UUID(value)
    except ValueError:
        identifier = None
    if identifier is not None:
        return db.get(Brand, identifier)
    return (db.query(Brand).filter(Brand.slug == value.lower()).first()
            or db.query(Brand).filter(func.lower(Brand.name) == value.lower()).first())
