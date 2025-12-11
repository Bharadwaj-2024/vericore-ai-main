export interface Issue {
  snippet: string;
  riskType: 'hallucination' | 'uncertain' | 'compliance-risk';
  explanation: string;
  humanCheckHint: string;
}

export interface AnalysisResult {
  score: number;
  label: 'High' | 'Medium' | 'Low';
  issues: Issue[];
  complianceReport: string;
  ndaauditNote: string;
  consensusSummary?: string;
}

export interface AnalyzeResponse {
  success: boolean;
  result?: AnalysisResult;
  voiceSummary?: string;
  voiceTranscript?: string;
  error?: string;
  timestamp: string;
}

export interface HistoryItem {
  id: string;
  timestamp: string;
  contextType: string;
  label: string;
  score: number;
  inputPreview: string;
}

export interface DashboardStats {
  checksToday: number;
  highRiskPercentage: number;
  estimatedFinesAvoided: number;
}

export type ContextType = 'legal' | 'finance' | 'compliance';
