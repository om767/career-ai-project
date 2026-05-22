from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.services import gemini_service
from backend.utils.security import get_current_user

class JobMatchingRequest(BaseModel):
    jobDescription: str = Field(..., min_length=10)
    resumeText: str = Field(..., min_length=10)
    collegeTier: str = Field(default="Tier 2/3")
    characterProfileKey: str = Field(default="Explorer")
    skills: list[str] = Field(default_factory=list)

router = APIRouter(
    prefix="/api/job-matching",
    tags=["Job Matching"]
)

@router.post("/analyze")
async def analyze_job_match(
    request: JobMatchingRequest,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    """
    Analyzes job description and resume compatibility.
    Protected endpoint: requires JWT authentication.
    """
    try:
        prompt = f"""
You are an expert career coach and recruiter specializing in helping students from {request.collegeTier} colleges land jobs at top companies. Your analysis must be constructive, encouraging, and highly actionable. Analyze the resume and job description for compatibility, skill gaps, and improvement suggestions. Provide feedback in simple markdown format.

Student profile: College tier {request.collegeTier}, character profile {request.characterProfileKey}, skills: {', '.join(request.skills) if request.skills else 'Not specified'}.

Job Description:
---
{request.jobDescription}
---

Resume Text:
---
{request.resumeText}
---

Provide an analysis with the following structure:
### Overall Match Score: [Give a score out of 10, e.g., 7.5/10]
(Briefly explain the score based on skills, experience, and qualifications match. Mention any standout strengths or major gaps.)

### Key Matching Skills & Experiences (Bulleted List - Max 5 items)
- Point 1
- Point 2
- Point 3

### Skill Gaps & Recommendations (Bulleted List - Max 5 items, Actionable Suggestions Only)
- Point 1
- Point 2
- Point 3

### Suggested Improvements to Resume (Bulleted List - Max 5 items, Specific to this Job Application Only)
- Point 1
- Point 2
- Point 3

### Next Steps (Bulleted List - Max 3 items, Prioritized by Impact and Feasibility for a Student from {request.collegeTier} College)
- Point 1
- Point 2
- Point 3
"""

        generated_text = gemini_service.generate_text_content(prompt)
        return {"analysis": generated_text}

    except Exception as e:
        print("Error during job matching analysis:", e)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to analyze job match"
        )
