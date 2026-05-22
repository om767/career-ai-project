from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel
from backend.services import gemini_service

class ChatRequest(BaseModel):
    message: str

router = APIRouter(
    prefix="/api/ai/chat",
    tags=["ChatBot"]
)

@router.post("/")
async def chat_with_bot(data: ChatRequest):
    """
    Continuous career AI chatbot assistant endpoint.
    """
    message = data.message.strip()
    if not message:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Message cannot be empty."
        )
        
    try:
        response_text = await gemini_service.chat_with_gemini(message)
        return {
            "response": response_text
        }
    except Exception as e:
        print("Chatbot Error:", e)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to retrieve AI chatbot response."
        )
