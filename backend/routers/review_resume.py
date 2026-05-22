from fastapi import APIRouter, HTTPException, status, Depends
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.services import gemini_service
from backend.utils.security import get_current_user

class ResumeReviewRequest(BaseModel):
    resume_text: str = Field(
        ..., 
        min_length=10, 
        description="The full text of the resume to review. Must be at least 10 characters long."
    )

router = APIRouter(
    prefix="/api/resume",
    tags=["Resume Review"]
)

@router.post("/review")
async def review_resume(
    request: ResumeReviewRequest,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    """
    Analyzes student resume text using Gemini AI for ATS compatibility and feedback.
    Protected endpoint: requires JWT authentication.
    """
    resume_text = request.resume_text.strip()
    if not resume_text:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Resume text cannot be empty."
        )

    try:
        review_result = await gemini_service.review_resume_text(resume_text)
        return {"review": review_result}
    except Exception as e:
        print(f"❌ Error in resume review: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Internal error during resume review: {str(e)}"
        )
