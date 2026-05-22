import os
import json
import logging
from typing import Optional, Type, Tuple
from pydantic import BaseModel
from google import genai
from google.genai import types

logger = logging.getLogger(__name__)

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

try:
    if GEMINI_API_KEY:
        client = genai.Client(api_key=GEMINI_API_KEY)
    else:
        # Default Client initialization (looks for GEMINI_API_KEY internally)
        client = genai.Client()
except Exception as e:
    logger.warning(f"Could not initialize official google-genai Client: {e}")
    client = None


def get_mock_json(response_schema: Type[BaseModel]) -> str:
    """
    Returns valid mock JSON aligned with the response_schema to prevent application crashes
    when Gemini API limits are exceeded or keys are missing.
    """
    schema_name = response_schema.__name__.lower()
    
    if "careerpath" in schema_name or "roadmap" in schema_name:
        return json.dumps({
            "roadmap": "### Phase 1: Foundation (Months 1-3)\n- Learn core programming concepts and system design fundamentals.\n- Master Git version control and database basics.\n\n### Phase 2: Core Stack & Application Architecture (Months 4-6)\n- Dive deep into FastAPI, SQLAlchemy ORM, and React + Vite.\n- Implement secure authentication mechanisms.\n\n### Phase 3: Advanced Optimization & Deployment (Months 7-9)\n- Explore caching (Redis) and message queues.\n- Deploy with Docker containerization to cloud services (AWS/GCP)."
        })
    elif "interviewsession" in schema_name:
        return json.dumps({
            "session_id": 101,
            "user_id": 1,
            "question": "What is the difference between a list and a tuple in Python?",
            "user_answer": "Lists are mutable and tuples are immutable.",
            "ai_feedback": "Excellent response! You correctly identified mutability. Note that lists use brackets [] and tuples use parentheses (). Score: 9.0/10.0.",
            "score": 9.0,
            "created_at": "2026-05-22T00:00:00"
        })
    elif "marketanalysis" in schema_name:
        return json.dumps({
            "salary_range": "$75,000 - $115,000 per year",
            "demand_level": "High",
            "growth_trend": "Expanding rapidly due to AI integration demands.",
            "key_skills": ["Python", "FastAPI", "React", "Docker", "SQLAlchemy", "Git"],
            "recommendations": "Develop cloud deployment skills and build end-to-end multi-tenant portals."
        })
    
    # Generic fallback based on schema fields
    mock_data = {}
    for field_name, field_info in response_schema.model_fields.items():
        field_type = field_info.annotation
        # Simple defaults
        if field_type == str:
            mock_data[field_name] = f"Mock {field_name}"
        elif field_type == int:
            mock_data[field_name] = 100
        elif field_type == float or field_type == float:
            mock_data[field_name] = 5.0
        elif getattr(field_type, '__origin__', None) is list:
            mock_data[field_name] = ["Mock Item 1", "Mock Item 2"]
        else:
            mock_data[field_name] = None
            
    return json.dumps(mock_data)


def generate_structured_content(
    prompt: str,
    response_schema: Type[BaseModel],
    system_instruction: Optional[str] = None,
) -> str:
    """
    Returns JSON text that matches the provided Pydantic schema using google-genai SDK.
    Includes rate-limit & error fallbacks returning validated mock data.
    """
    if not client:
        logger.warning("Gemini Client not initialized. Returning mock data.")
        return get_mock_json(response_schema)
        
    try:
        config = types.GenerateContentConfig(
            response_mime_type="application/json",
            response_schema=response_schema,
            system_instruction=system_instruction,
            temperature=0.7
        )
        
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=prompt,
            config=config
        )
        
        text = response.text or ""
        if not text.strip():
            raise ValueError("Gemini returned empty text")
        return text.strip()
        
    except Exception as e:
        logger.error(f"Gemini API failure: {e}. Falling back to mock data.")
        return get_mock_json(response_schema)


async def generate_career_path(job_title: str) -> str:
    """Generates career path roadmap text."""
    system_instruction = "You are an elite career development strategist. Output structured career roadmaps."
    prompt = f"Provide a complete career roadmap to succeed as a: '{job_title}'."
    
    # We import schema inline to avoid circular imports
    from backend.schemas import CareerPathResponse
    result_json = generate_structured_content(
        prompt=prompt,
        response_schema=CareerPathResponse,
        system_instruction=system_instruction
    )
    try:
        data = json.loads(result_json)
        return data.get("roadmap", "No roadmap generated.")
    except Exception:
        return "Failed to generate roadmap."


async def generate_interview_question(job_title: str, experience_level: str) -> str:
    """Generates the first question for a mock interview."""
    if not client:
        return f"Could you describe your experience working with {job_title} at a {experience_level} level?"
    try:
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=f"Generate a single, challenging interview question for a {job_title} position at {experience_level} level. Output ONLY the question text.",
            config=types.GenerateContentConfig(temperature=0.7)
        )
        return (response.text or "").strip() or f"Describe a complex project you worked on as a {job_title}."
    except Exception:
        return f"Describe a complex project you worked on as a {job_title}."


async def process_interview_answer(
    current_question: str, answer: str, job_title: str, experience_level: str
) -> Tuple[str, str]:
    """Evaluates the user's answer and generates the next question."""
    if not client:
        return (
            "Your answer is noted. Good job highlighting the key aspects.", 
            "Can you discuss another system design challenge you faced?"
        )
    try:
        prompt = (
            f"The candidate is interviewing for a {job_title} role at {experience_level} level.\n"
            f"Question: {current_question}\n"
            f"Answer: {answer}\n"
            "Provide professional, concise feedback on their answer and then ask the next technical question."
        )
        
        class FeedbackSchema(BaseModel):
            feedback: str
            next_question: str
            
        config = types.GenerateContentConfig(
            response_mime_type="application/json",
            response_schema=FeedbackSchema,
            temperature=0.7
        )
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=prompt,
            config=config
        )
        data = json.loads(response.text or "{}")
        return (
            data.get("feedback", "Good explanation of core concepts."),
            data.get("next_question", "What is your approach to handling database locking in high-throughput applications?")
        )
    except Exception:
        return (
            "Good explanation of core concepts.",
            "What is your approach to handling database locking in high-throughput applications?"
        )


async def chat_with_gemini(message: str) -> str:
    """Simple chat endpoint for chatbot."""
    if not client:
        return "Gemini is not configured. Ask me about careers and jobs!"
    try:
        prompt = (
            "You are a helpful career assistant.\n"
            "Only answer questions related to careers, jobs, job market, and skills.\n"
            "If the question is outside this scope, politely decline.\n"
            f"User message: {message}"
        )
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=prompt
        )
        return (response.text or "").strip()
    except Exception as e:
        return f"I'm sorry, I'm having trouble connecting to Gemini. {e}"


async def review_resume_text(resume_text: str) -> str:
    """ATS and formatting analysis for resume."""
    if not client:
        return "ATS Compatibility Score: 7/10. Add more keywords and impact metrics to improve."
    try:
        prompt = (
            "You are an expert career coach and recruiter specializing in helping students land jobs.\n"
            "Analyze the resume for ATS compatibility, impact metrics, action verbs, and clarity.\n"
            f"Resume Text:\n{resume_text}"
        )
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=prompt
        )
        return (response.text or "").strip()
    except Exception as e:
        return f"Error reviewing resume: {e}"


def generate_text_content(prompt: str) -> str:
    """Generates freeform text content. Returns mock content if API fails."""
    if not client:
        return "Mock Response: Gemini API key is missing or client is not initialized."
    try:
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=prompt
        )
        return (response.text or "").strip()
    except Exception as e:
        logger.error(f"Gemini text generation failed: {e}")
        return "Mock Response: Gemini API limit exceeded or network timeout."
