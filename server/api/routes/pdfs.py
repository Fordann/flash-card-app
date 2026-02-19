from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from fastapi.responses import Response
from sqlalchemy.orm import Session
from database import get_db
from database.schemas.pdf import PdfResponse
from services.pdf_service import save_pdf, get_pdf_by_id, get_all_pdfs, delete_page
from storage import storage

router = APIRouter(prefix="/pdfs", tags=["pdfs"])


@router.post("/", response_model=PdfResponse, status_code=201)
async def upload_pdf(file: UploadFile = File(...), db: Session = Depends(get_db)):
    file_bytes = await file.read()
    pdf = save_pdf(title=file.filename, file_bytes=file_bytes, db=db)
    return PdfResponse.model_validate(pdf)


@router.get("/", response_model=list[PdfResponse])
def list_pdfs(db: Session = Depends(get_db)):
    return get_all_pdfs(db)


@router.get("/{pdf_id}", response_model=PdfResponse)
def get_pdf(pdf_id: str, db: Session = Depends(get_db)):
    pdf = get_pdf_by_id(pdf_id, db)
    if not pdf:
        raise HTTPException(status_code=404, detail="PDF not found")
    return PdfResponse.model_validate(pdf)


@router.get("/{pdf_id}/file")
def get_pdf_file(pdf_id: str, db: Session = Depends(get_db)):
    pdf = get_pdf_by_id(pdf_id, db)
    if not pdf:
        raise HTTPException(status_code=404, detail="PDF not found")
    # To migrate to S3: return a redirect to a presigned URL instead
    data = storage.read(pdf.file_key)
    return Response(content=data, media_type="application/pdf")


@router.delete("/{pdf_id}/pages/{page_number}", response_model=PdfResponse)
def delete_pdf_page(pdf_id: str, page_number: int, db: Session = Depends(get_db)):
    pdf = delete_page(pdf_id, page_number, db)
    if not pdf:
        raise HTTPException(status_code=404, detail="PDF not found")
    return PdfResponse.model_validate(pdf)
