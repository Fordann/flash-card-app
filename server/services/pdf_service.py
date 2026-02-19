import fitz
from sqlalchemy import select
from sqlalchemy.orm import Session
from database.models.Pdf import Pdf
from database.base import generate_uuid
from storage import storage


def save_pdf(title: str, file_bytes: bytes, db: Session) -> Pdf:
    pdf_id = generate_uuid()
    file_key = f"{pdf_id}.pdf"

    storage.save(file_key, file_bytes)

    pdf = Pdf(id=pdf_id, title=title, file_key=file_key)
    db.add(pdf)
    db.commit()
    db.refresh(pdf)
    return pdf


def get_pdf_by_id(pdf_id: str, db: Session) -> Pdf | None:
    return db.get(Pdf, pdf_id)


def get_all_pdfs(db: Session) -> list[Pdf]:
    stmt = select(Pdf)
    return db.scalars(stmt).all()


def delete_page(pdf_id: str, page_number: int, db: Session) -> Pdf | None:
    pdf = db.get(Pdf, pdf_id)
    if not pdf:
        return None

    file_bytes = storage.read(pdf.file_key)
    doc = fitz.open(stream=file_bytes, filetype="pdf")

    # page_number is 1-indexed from the frontend
    doc.delete_page(page_number - 1)

    storage.save(pdf.file_key, doc.tobytes())
    doc.close()

    pdf.page_count = len(doc) if pdf.page_count is not None else None
    db.commit()
    db.refresh(pdf)
    return pdf
