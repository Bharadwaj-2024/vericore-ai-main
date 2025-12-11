from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime
import uuid

from app.models import (
    AnalyzeRequest, 
    AnalyzeResponse, 
    HealthResponse,
    HistoryItem
)
from app.analyzer import analyze_text

app = FastAPI(
    title="VibeTrust AI Guardian API",
    description="AI Trust & Compliance Checker for High-Stakes GenAI Outputs",
    version="1.0.0"
)

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173", "http://127.0.0.1:3000", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory history storage
analysis_history: list[HistoryItem] = []
MAX_HISTORY = 20


@app.get("/", response_model=HealthResponse)
async def root():
    """Health check endpoint."""
    return HealthResponse(
        status="healthy",
        version="1.0.0"
    )


@app.get("/health", response_model=HealthResponse)
async def health():
    """Health check endpoint."""
    return HealthResponse(
        status="healthy", 
        version="1.0.0"
    )


@app.post("/analyze", response_model=AnalyzeResponse)
async def analyze(request: AnalyzeRequest):
    """
    Analyze AI-generated text for hallucinations and compliance risks.
    
    This endpoint simulates multi-model consensus by using a sophisticated
    prompt that instructs the LLM to consider multiple perspectives.
    """
    try:
        result, voice_summary = analyze_text(
            answer_text=request.answerText,
            context_type=request.contextType,
            voice_mode=request.voiceMode
        )
        
        # Build voice transcript if in voice mode
        voice_transcript = None
        if request.voiceMode and voice_summary:
            voice_transcript = f"User: Is this AI answer safe to use?\nVibeTrust: {voice_summary}"
        
        # Store in history
        history_item = HistoryItem(
            id=str(uuid.uuid4()),
            timestamp=datetime.now().isoformat(),
            contextType=request.contextType,
            label=result.label,
            score=result.score,
            inputPreview=request.answerText[:40] + ("..." if len(request.answerText) > 40 else "")
        )
        analysis_history.insert(0, history_item)
        
        # Keep only last MAX_HISTORY items
        while len(analysis_history) > MAX_HISTORY:
            analysis_history.pop()
        
        return AnalyzeResponse(
            success=True,
            result=result,
            voiceSummary=voice_summary,
            voiceTranscript=voice_transcript,
            timestamp=datetime.now().isoformat()
        )
        
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        return AnalyzeResponse(
            success=False,
            error=f"Analysis failed: {str(e)}",
            timestamp=datetime.now().isoformat()
        )


@app.get("/history", response_model=list[HistoryItem])
async def get_history():
    """Get the analysis history."""
    return analysis_history[:10]


@app.get("/stats")
async def get_stats():
    """Get dashboard statistics."""
    if not analysis_history:
        return {
            "checksToday": 0,
            "highRiskPercentage": 0,
            "estimatedFinesAvoided": 0
        }
    
    # Calculate stats from history
    checks_today = len(analysis_history)
    low_trust_count = sum(1 for h in analysis_history if h.label == "Low")
    high_risk_pct = round((low_trust_count / len(analysis_history)) * 100) if analysis_history else 0
    
    # Simulated fines avoided calculation
    # Higher scores = more fines avoided (fictional calculation for demo)
    avg_score = sum(h.score for h in analysis_history) / len(analysis_history)
    fines_avoided = int((avg_score / 100) * len(analysis_history) * 15000)  # $15k per good check
    
    return {
        "checksToday": checks_today,
        "highRiskPercentage": high_risk_pct,
        "estimatedFinesAvoided": fines_avoided
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
