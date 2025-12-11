from pydantic import BaseModel, Field
from typing import List, Literal, Optional
from datetime import datetime


class AnalyzeRequest(BaseModel):
    answerText: str = Field(..., min_length=10, description="The AI-generated text to analyze")
    contextType: Literal["legal", "finance", "compliance"] = Field(..., description="The domain context")
    voiceMode: bool = Field(default=False, description="Whether this is a voice-activated query")


class Issue(BaseModel):
    snippet: str
    riskType: Literal["hallucination", "uncertain", "compliance-risk"]
    explanation: str
    humanCheckHint: str


class AnalysisResult(BaseModel):
    score: int = Field(..., ge=0, le=100)
    label: Literal["High", "Medium", "Low"]
    issues: List[Issue]
    complianceReport: str
    ndaauditNote: str
    consensusSummary: Optional[str] = None


class AnalyzeResponse(BaseModel):
    success: bool
    result: Optional[AnalysisResult] = None
    voiceSummary: Optional[str] = None
    voiceTranscript: Optional[str] = None
    error: Optional[str] = None
    timestamp: str = Field(default_factory=lambda: datetime.now().isoformat())


class HistoryItem(BaseModel):
    id: str
    timestamp: str
    contextType: str
    label: str
    score: int
    inputPreview: str


class HealthResponse(BaseModel):
    status: str
    version: str
