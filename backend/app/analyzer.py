import json
import re
from openai import OpenAI
from app.config import OPENAI_API_KEY
from app.prompts import SYSTEM_PROMPT, build_user_prompt, VOICE_SUMMARY_PROMPT
from app.models import AnalysisResult, Issue


def get_openai_client():
    if not OPENAI_API_KEY:
        raise ValueError("OPENAI_API_KEY is not configured")
    return OpenAI(api_key=OPENAI_API_KEY)


def parse_llm_response(response_text: str) -> dict:
    """Parse the LLM response, handling potential JSON formatting issues."""
    # Try to extract JSON from the response
    text = response_text.strip()
    
    # Remove markdown code blocks if present
    if text.startswith("```json"):
        text = text[7:]
    if text.startswith("```"):
        text = text[3:]
    if text.endswith("```"):
        text = text[:-3]
    
    text = text.strip()
    
    # Try direct parsing
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        pass
    
    # Try to find JSON object in the text
    json_match = re.search(r'\{[\s\S]*\}', text)
    if json_match:
        try:
            return json.loads(json_match.group())
        except json.JSONDecodeError:
            pass
    
    raise ValueError(f"Could not parse JSON from LLM response: {text[:200]}...")


def validate_and_normalize_result(data: dict) -> AnalysisResult:
    """Validate and normalize the parsed result."""
    # Ensure score is within bounds
    score = max(0, min(100, int(data.get("score", 50))))
    
    # Determine label based on score if not provided or invalid
    label = data.get("label", "")
    if label not in ["High", "Medium", "Low"]:
        if score >= 80:
            label = "High"
        elif score >= 50:
            label = "Medium"
        else:
            label = "Low"
    
    # Process issues
    issues = []
    raw_issues = data.get("issues", [])
    for issue in raw_issues:
        if isinstance(issue, dict):
            risk_type = issue.get("riskType", "uncertain")
            if risk_type not in ["hallucination", "uncertain", "compliance-risk"]:
                risk_type = "uncertain"
            
            issues.append(Issue(
                snippet=str(issue.get("snippet", ""))[:150],
                riskType=risk_type,
                explanation=str(issue.get("explanation", "No explanation provided")),
                humanCheckHint=str(issue.get("humanCheckHint", "Please review this section manually"))
            ))
    
    return AnalysisResult(
        score=score,
        label=label,
        issues=issues,
        complianceReport=str(data.get("complianceReport", "Analysis completed. Please review the flagged issues.")),
        ndaauditNote=str(data.get("ndaauditNote", "Trust analysis performed. See detailed report for findings.")),
        consensusSummary=data.get("consensusSummary")
    )


def analyze_text(answer_text: str, context_type: str, voice_mode: bool = False) -> tuple[AnalysisResult, str | None]:
    """
    Analyze the given text using OpenAI and return structured results.
    Returns: (AnalysisResult, voice_summary or None)
    """
    client = get_openai_client()
    
    # Build the user prompt
    user_prompt = build_user_prompt(answer_text, context_type, voice_mode)
    
    # Call OpenAI
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": user_prompt}
        ],
        temperature=0.3,
        max_tokens=2000
    )
    
    # Parse the response
    response_text = response.choices[0].message.content
    parsed_data = parse_llm_response(response_text)
    result = validate_and_normalize_result(parsed_data)
    
    # Generate voice summary if needed
    voice_summary = None
    if voice_mode:
        main_concern = result.issues[0].explanation if result.issues else "No major concerns identified"
        
        voice_response = client.chat.completions.create(
            model="gpt-4o",
            messages=[
                {"role": "user", "content": VOICE_SUMMARY_PROMPT.format(
                    score=result.score,
                    label=result.label,
                    issue_count=len(result.issues),
                    main_concern=main_concern
                )}
            ],
            temperature=0.7,
            max_tokens=150
        )
        voice_summary = voice_response.choices[0].message.content.strip()
    
    return result, voice_summary
