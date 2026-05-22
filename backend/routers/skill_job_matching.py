from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field
from typing import List
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.services import gemini_service
from backend.utils.security import get_current_user

# --- Response schemas for structured validation ---
class SkillAnalysisSchema(BaseModel):
    skillLevel: str
    keyStrengths: List[str]
    suggestedCareers: List[str]

class SuggestedJobSchema(BaseModel):
    title: str
    company: str
    location: str
    description: str
    matchScore: int
    salaryRange: str

class SkillJobMatchingResponseSchema(BaseModel):
    skillAnalysis: SkillAnalysisSchema
    suggestedJobs: List[SuggestedJobSchema]

# --- Request Schema ---
class SkillJobMatchingRequest(BaseModel):
    skills: list[str] = Field(..., min_items=1)
    collegeTier: str = Field(default="Tier 2/3")
    characterProfileKey: str = Field(default="Explorer")

router = APIRouter(
    prefix="/api/skill-job-matching",
    tags=["Skill Job Matching"]
)

@router.post("/analyze", response_model=SkillJobMatchingResponseSchema)
async def analyze_skills(
    request: SkillJobMatchingRequest,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    """
    Analyzes student skills to recommend matches and job careers.
    Protected endpoint: requires JWT authentication.
    """
    try:
        system_instruction = (
            f"You are an expert career coach specializing in helping students from {request.collegeTier} colleges "
            "find suitable jobs based on their skills. Output JSON exactly matching the provided response schema structure."
        )

        prompt = f"""
Student profile: College tier {request.collegeTier}, character profile {request.characterProfileKey}.
Skills provided: {', '.join(request.skills)}

Suggest 3-5 relevant jobs based on the skills. Focus on entry-level positions suitable for {request.collegeTier} college graduates.
"""

        raw_json = gemini_service.generate_structured_content(
            prompt=prompt,
            response_schema=SkillJobMatchingResponseSchema,
            system_instruction=system_instruction
        )
        
        # Validate structure
        result = SkillJobMatchingResponseSchema.model_validate_json(raw_json)
        return result

    except Exception as e:
        print("Error during skill job matching analysis:", e)
        # Safe fallback response
        return SkillJobMatchingResponseSchema(
            skillAnalysis=SkillAnalysisSchema(
                skillLevel="Intermediate",
                keyStrengths=request.skills[:3] if request.skills else ["Python"],
                suggestedCareers=["Software Developer", "Technical Support Analyst"]
            ),
            suggestedJobs=[
                SuggestedJobSchema(
                    title="Junior Developer",
                    company="CloudTech Solutions",
                    location="Remote",
                    description="Support development team on cloud applications and API integrations.",
                    matchScore=80,
                    salaryRange="$55,000 - $70,000"
                )
            ]
        )
