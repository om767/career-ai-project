from fastapi import APIRouter, status, HTTPException
from datetime import datetime
import json

from backend.schemas import (
    CareerPathRequest,
    CareerPathResponse,
    InterviewFeedbackRequest,
    InterviewFeedbackResponse,
    MarketAnalysisResponse,
    InterviewSessionSchema,
)
from backend.services.gemini_service import generate_structured_content


router = APIRouter(prefix="/api/ai", tags=["AI Career & Interview Portal"])

@router.post("/career-path", response_model=CareerPathResponse, status_code=status.HTTP_200_OK)
async def generate_career_roadmap(payload: CareerPathRequest):
    """
    Builds an optimized, multi-phase technical roadmap for a specific job title.
    Returns markdown documentation nested inside a JSON layout.
    """
    system_instruction = (
        "You are an elite career development strategist. Provide highly granular, actionable roadmap timelines. "
        "Your final response MUST fully populate the JSON layout schema matching the 'CareerPathResponse' format."
    )
    
    prompt = f"Provide a thorough professional career milestone roadmap to achieve success as a: '{payload.job_title}'."
    
    raw_json_response = generate_structured_content(
        prompt=prompt,
        response_schema=CareerPathResponse,
        system_instruction=system_instruction
    )
    
    return CareerPathResponse.model_validate_json(raw_json_response)


@router.post("/interview-feedback", response_model=InterviewFeedbackResponse, status_code=status.HTTP_200_OK)
async def analyze_interview_performance(payload: InterviewFeedbackRequest):
    """
    Evaluates candidate text responses to map technical gaps and return an interview session object.
    """
    # Because your InterviewFeedbackResponse expects an embedded 'InterviewSessionSchema', 
    # we have Gemini generate that internal structure directly.
    system_instruction = (
        "You are an expert technical interviewer. Evaluate the candidate's answer based on the question. "
        "Provide constructive feedback and a performance score out of 10.0. "
        "Your response must match the fields needed to populate an InterviewSessionSchema."
    )
    
    prompt = (
        f"Question asked: {payload.question}\n"
        f"Candidate's Answer: {payload.user_answer}"
    )
    
    # We pass InterviewSessionSchema as the constraint to guarantee we get clean inner fields
    raw_json_response = generate_structured_content(
        prompt=prompt,
        response_schema=InterviewSessionSchema,
        system_instruction=system_instruction
    )
    
    try:
        parsed_data = json.loads(raw_json_response)
        
        # Overwrite database metadata fields that the AI wouldn't know
        parsed_data["session_id"] = 101  # Mock session index or temporary sequence tracking
        parsed_data["user_id"] = 1       # Context reference placeholder 
        parsed_data["question"] = payload.question
        parsed_data["user_answer"] = payload.user_answer
        parsed_data["created_at"] = datetime.utcnow().isoformat()
        
        # Enforce score constraint to match your Decimal type mapping
        if parsed_data.get("score") is not None:
            parsed_data["score"] = round(float(parsed_data["score"]), 2)
            
        return {"session": parsed_data}
        
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to assemble structured interview response: {str(e)}"
        )


@router.get("/market-trends/{job_title}", response_model=MarketAnalysisResponse, status_code=status.HTTP_200_OK)
async def fetch_market_analysis(job_title: str):
    """
    Gathers industry demands, average wage brackets, and technical stacks for specified tech fields.
    """
    system_instruction = (
        "You are an industry-leading technical recruiter and macro-market analyst. "
        "Your final response MUST fully populate the JSON layout schema matching the 'MarketAnalysisResponse' format."
    )
    
    prompt = (
        f"Provide a market demand analysis for: '{job_title}'. "
        f"Include a practical salary_range string, demand_level, growth_trend, key_skills list, and recommendations text."
    )
    
    raw_json_response = generate_structured_content(
        prompt=prompt,
        response_schema=MarketAnalysisResponse,
        system_instruction=system_instruction
    )
    
    return MarketAnalysisResponse.model_validate_json(raw_json_response)