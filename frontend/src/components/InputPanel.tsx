import { useState } from 'react';
import { Send, Mic, MicOff, Sparkles } from 'lucide-react';
import { ContextType } from '../types';

interface InputPanelProps {
  onSubmit: (text: string, context: ContextType, voiceMode: boolean) => void;
  isLoading: boolean;
}

const CONTEXT_OPTIONS: { value: ContextType; label: string; icon: string }[] = [
  { value: 'legal', label: 'Legal / Contract Review', icon: '⚖️' },
  { value: 'finance', label: 'Financial / Audit / Risk', icon: '📊' },
  { value: 'compliance', label: 'Policy / Regulatory Compliance', icon: '📋' },
];

const SAMPLE_TEXTS: Record<ContextType, string> = {
  legal: `This contract is governed by the Universal Commercial Code Section 2-201, which requires all sales of goods over $500 to be in writing. The indemnification clause in Section 5.2 provides full protection against all third-party claims. Based on recent Supreme Court rulings, this NDA is fully enforceable in all 50 states without any exceptions.`,
  finance: `Based on our analysis, the company's Q3 revenue growth of 15% YoY is sustainable and will likely continue for the next 8 quarters. The debt-to-equity ratio of 0.8 is well within acceptable limits according to Basel III requirements. Our proprietary model indicates a 95% probability that the stock price will increase by 20% within 6 months.`,
  compliance: `Our data processing activities are fully compliant with GDPR Article 6 requirements. The consent mechanism implemented automatically satisfies all regulatory requirements across EU member states. Employee background checks can be conducted without explicit consent under the legitimate interest exemption, which applies universally to all HR processes.`,
};

export function InputPanel({ onSubmit, isLoading }: InputPanelProps) {
  const [text, setText] = useState('');
  const [context, setContext] = useState<ContextType>('legal');
  const [voiceMode, setVoiceMode] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() && !isLoading) {
      onSubmit(text, context, voiceMode);
    }
  };

  const loadSample = () => {
    setText(SAMPLE_TEXTS[context]);
  };

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-gray-800">
            {voiceMode ? '🎤 Voice Audit Query' : '📝 Content to Verify'}
          </h2>
          <p className="text-sm text-gray-500 mt-0.5">Paste AI-generated text for analysis</p>
        </div>
        <button
          onClick={loadSample}
          className="text-sm text-brand-600 hover:text-brand-700 flex items-center gap-1.5 bg-brand-50 hover:bg-brand-100 px-3 py-1.5 rounded-lg transition-colors font-medium"
        >
          <Sparkles className="w-4 h-4" />
          Try Sample
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Context Pills */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Select Context
          </label>
          <div className="flex flex-wrap gap-2">
            {CONTEXT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setContext(opt.value)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  context === opt.value
                    ? 'bg-gradient-to-r from-brand-600 to-brand-700 text-white shadow-md shadow-brand-500/25'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {opt.icon} {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Text Area */}
        <div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={voiceMode 
              ? "Your spoken query will appear here..."
              : "Paste AI-generated text here to check for hallucinations, compliance risks, and get verification reports..."
            }
            rows={7}
            className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:border-brand-500 resize-none text-gray-800 placeholder-gray-400 transition-all bg-gray-50/50 focus:bg-white"
          />
          <div className="flex justify-between mt-2 px-1">
            <span className={`text-xs font-medium ${text.length >= 10 ? 'text-green-600' : 'text-gray-400'}`}>
              {text.length} characters
            </span>
            <span className="text-xs text-gray-400">
              Min 10 required
            </span>
          </div>
        </div>

        {/* Voice Mode Toggle */}
        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl border border-purple-100">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              voiceMode ? 'bg-purple-500 text-white' : 'bg-white text-gray-400'
            } transition-all shadow-sm`}>
              {voiceMode ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
            </div>
            <div>
              <span className="text-sm font-semibold text-gray-700 block">
                Voice Audit Mode
              </span>
              <span className="text-xs text-gray-500">
                Simulated voice compliance queries
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setVoiceMode(!voiceMode)}
            className={`relative inline-flex h-7 w-12 items-center rounded-full transition-all duration-300 ${
              voiceMode ? 'bg-purple-500' : 'bg-gray-300'
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition-transform duration-300 ${
                voiceMode ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={text.trim().length < 10 || isLoading}
          className={`w-full py-4 px-6 rounded-xl font-bold text-white flex items-center justify-center gap-3 transition-all duration-300 ${
            text.trim().length >= 10 && !isLoading
              ? 'bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 shadow-lg shadow-brand-500/30 hover:shadow-xl hover:shadow-brand-500/40 hover:-translate-y-0.5'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Analyzing...
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              Run Trust Check
            </>
          )}
        </button>
      </form>
    </div>
  );
}
