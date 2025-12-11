import { useState, useEffect, useCallback } from 'react';
import {
  Header,
  InputPanel,
  TrustScoreCard,
  FlaggedIssuesCard,
  ComplianceReportCard,
  VoiceTranscript,
  HistoryPanel,
  RiskDashboard,
} from './components';
import { AnalyzeResponse, HistoryItem, DashboardStats, ContextType } from './types';
import { analyzeText, getStats, checkHealth } from './api';

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [result, setResult] = useState<AnalyzeResponse | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    checksToday: 0,
    highRiskPercentage: 0,
    estimatedFinesAvoided: 0,
  });
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'analyze' | 'dashboard'>('analyze');

  useEffect(() => {
    const checkApi = async () => {
      const healthy = await checkHealth();
      setIsConnected(healthy);
    };
    checkApi();
    const interval = setInterval(checkApi, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const newStats = await getStats();
      setStats(newStats);
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    }
  }, []);

  useEffect(() => {
    if (isConnected) {
      fetchStats();
    }
  }, [isConnected, fetchStats, history.length]);

  const handleSubmit = async (text: string, context: ContextType, voiceMode: boolean) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await analyzeText(text, context, voiceMode);
      
      if (response.success && response.result) {
        setResult(response);
        
        const newHistoryItem: HistoryItem = {
          id: Date.now().toString(),
          timestamp: response.timestamp,
          contextType: context,
          label: response.result.label,
          score: response.result.score,
          inputPreview: text.slice(0, 40) + (text.length > 40 ? '...' : ''),
        };
        
        setHistory((prev) => [newHistoryItem, ...prev].slice(0, 10));
        await fetchStats();
      } else {
        setError(response.error || 'Analysis failed. Please try again.');
      }
    } catch (err) {
      console.error('Analysis error:', err);
      setError(
        err instanceof Error 
          ? `Connection error: ${err.message}. Make sure the backend is running.`
          : 'An unexpected error occurred.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50">
      <Header isConnected={isConnected} />

      {/* Tab Navigation */}
      <div className="max-w-7xl mx-auto px-6 pt-8">
        <div className="inline-flex gap-1 bg-white/70 backdrop-blur-sm p-1.5 rounded-2xl shadow-sm border border-gray-200/50">
          <button
            onClick={() => setActiveTab('analyze')}
            className={`px-8 py-3 rounded-xl font-medium text-sm transition-all duration-300 ${
              activeTab === 'analyze'
                ? 'bg-gradient-to-r from-brand-600 to-brand-700 text-white shadow-lg shadow-brand-500/25'
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100/80'
            }`}
          >
            🔍 Analyze Content
          </button>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-8 py-3 rounded-xl font-medium text-sm transition-all duration-300 ${
              activeTab === 'dashboard'
                ? 'bg-gradient-to-r from-brand-600 to-brand-700 text-white shadow-lg shadow-brand-500/25'
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100/80'
            }`}
          >
            📊 Risk Dashboard
          </button>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-10">
        {activeTab === 'dashboard' ? (
          <div className="space-y-10 animate-fadeIn">
            <RiskDashboard stats={stats} />
            <HistoryPanel history={history} />
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 animate-fadeIn">
            {/* Left Column - Input */}
            <div className="xl:col-span-5 space-y-6">
              <InputPanel onSubmit={handleSubmit} isLoading={isLoading} />
              
              {error && (
                <div className="bg-gradient-to-r from-red-50 to-rose-50 border border-red-100 rounded-2xl p-6 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-lg">⚠️</span>
                    </div>
                    <div>
                      <p className="font-semibold text-red-800">Analysis Error</p>
                      <p className="text-red-600 text-sm mt-1 leading-relaxed">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Quick History */}
              {history.length > 0 && !result && (
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-100 shadow-sm">
                  <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
                    <span className="w-6 h-6 bg-gray-100 rounded-lg flex items-center justify-center text-xs">📋</span>
                    Recent Checks
                  </h3>
                  <div className="space-y-2">
                    {history.slice(0, 3).map((item) => (
                      <div key={item.id} className="flex items-center justify-between bg-gray-50/80 hover:bg-gray-100/80 transition-colors rounded-xl px-4 py-3 cursor-default">
                        <span className="text-gray-600 text-sm truncate max-w-[180px]">{item.inputPreview}</span>
                        <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                          item.label === 'High' ? 'bg-emerald-100 text-emerald-700' :
                          item.label === 'Medium' ? 'bg-amber-100 text-amber-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {item.score}/100
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column - Results */}
            <div className="xl:col-span-7">
              {isLoading ? (
                <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-10 border border-gray-100 shadow-xl">
                  <div className="flex flex-col items-center justify-center py-16">
                    <div className="relative mb-8">
                      <div className="w-24 h-24 border-4 border-brand-100 rounded-full"></div>
                      <div className="absolute top-0 left-0 w-24 h-24 border-4 border-brand-500 rounded-full border-t-transparent animate-spin"></div>
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-3xl">🛡️</div>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800">Analyzing Content</h3>
                    <p className="text-gray-500 mt-3 text-center max-w-sm">Running multi-model consensus verification...</p>
                    <div className="flex gap-4 mt-8">
                      <div className="px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-medium animate-pulse">GPT-like</div>
                      <div className="px-4 py-2 bg-purple-50 text-purple-600 rounded-full text-sm font-medium animate-pulse" style={{animationDelay: '0.2s'}}>Claude-like</div>
                      <div className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full text-sm font-medium animate-pulse" style={{animationDelay: '0.4s'}}>Llama-like</div>
                    </div>
                  </div>
                </div>
              ) : result?.result ? (
                <div className="space-y-8">
                  <TrustScoreCard
                    score={result.result.score}
                    label={result.result.label}
                  />

                  {result.result.issues.length > 0 && (
                    <FlaggedIssuesCard issues={result.result.issues} />
                  )}

                  <ComplianceReportCard
                    complianceReport={result.result.complianceReport}
                    ndaauditNote={result.result.ndaauditNote}
                    consensusSummary={result.result.consensusSummary}
                  />

                  {result.voiceSummary && result.voiceTranscript && (
                    <VoiceTranscript
                      voiceSummary={result.voiceSummary}
                      voiceTranscript={result.voiceTranscript}
                    />
                  )}
                </div>
              ) : (
                <div className="bg-white/80 backdrop-blur-sm rounded-3xl border border-gray-100 shadow-xl p-12 text-center">
                  <div className="w-28 h-28 bg-gradient-to-br from-brand-50 via-blue-50 to-indigo-100 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-inner">
                    <span className="text-6xl">🛡️</span>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-800 mb-4">
                    Ready to Verify
                  </h3>
                  <p className="text-gray-500 max-w-lg mx-auto text-lg leading-relaxed">
                    Paste any AI-generated content and run a trust check to detect 
                    hallucinations and compliance risks.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
                    <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-full">
                      <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
                      <span className="text-sm text-emerald-700 font-medium">Hallucination Detection</span>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full">
                      <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                      <span className="text-sm text-blue-700 font-medium">Compliance Analysis</span>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-purple-50 rounded-full">
                      <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                      <span className="text-sm text-purple-700 font-medium">Audit Reports</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200/50 bg-white/50 backdrop-blur-sm mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              VibeTrust AI Guardian © 2024 • Enterprise AI Trust & Compliance Layer
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <span className="flex items-center gap-1.5">🔒 SOC2 Ready</span>
              <span className="flex items-center gap-1.5">📋 GDPR Compliant</span>
              <span className="flex items-center gap-1.5">⚡ Real-time</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
