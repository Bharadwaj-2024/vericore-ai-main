import { AlertTriangle, HelpCircle, ShieldAlert, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';
import { Issue } from '../types';
import { useState } from 'react';

interface FlaggedIssuesCardProps {
  issues: Issue[];
}

const getRiskIcon = (riskType: Issue['riskType']) => {
  switch (riskType) {
    case 'hallucination':
      return <ShieldAlert className="w-5 h-5 text-red-500" />;
    case 'uncertain':
      return <HelpCircle className="w-5 h-5 text-amber-500" />;
    case 'compliance-risk':
      return <AlertTriangle className="w-5 h-5 text-orange-500" />;
  }
};

const getRiskLabel = (riskType: Issue['riskType']) => {
  switch (riskType) {
    case 'hallucination':
      return { text: 'Hallucination', color: 'bg-red-500 text-white', bgLight: 'bg-red-50' };
    case 'uncertain':
      return { text: 'Uncertain', color: 'bg-amber-500 text-white', bgLight: 'bg-amber-50' };
    case 'compliance-risk':
      return { text: 'Compliance', color: 'bg-orange-500 text-white', bgLight: 'bg-orange-50' };
  }
};

export function FlaggedIssuesCard({ issues }: FlaggedIssuesCardProps) {
  const [expandedIssue, setExpandedIssue] = useState<number | null>(0);

  if (issues.length === 0) {
    return (
      <div className="bg-gradient-to-br from-emerald-50 to-green-50 border-2 border-emerald-200 rounded-2xl p-8">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center">
            <span className="text-3xl">✓</span>
          </div>
          <div>
            <h3 className="text-xl font-bold text-emerald-800">All Clear</h3>
            <p className="text-emerald-600 mt-1">No significant issues detected. The AI output appears reliable.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm border border-gray-100 rounded-2xl p-6 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
            <AlertCircle className="w-5 h-5 text-red-600" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800">Flagged Issues</h3>
            <p className="text-sm text-gray-500">Requires human review</p>
          </div>
        </div>
        <span className="bg-red-500 text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-lg shadow-red-500/25">
          {issues.length} found
        </span>
      </div>

      <div className="space-y-3">
        {issues.map((issue, index) => {
          const riskLabel = getRiskLabel(issue.riskType);
          const isExpanded = expandedIssue === index;

          return (
            <div
              key={index}
              className={`border-2 rounded-xl overflow-hidden transition-all ${
                isExpanded ? 'border-gray-300 shadow-md' : 'border-gray-100'
              }`}
            >
              <button
                onClick={() => setExpandedIssue(isExpanded ? null : index)}
                className={`w-full px-5 py-4 flex items-start gap-4 hover:bg-gray-50 transition-colors text-left ${
                  isExpanded ? 'bg-gray-50' : ''
                }`}
              >
                <div className={`w-10 h-10 ${riskLabel.bgLight} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  {getRiskIcon(issue.riskType)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className={`${riskLabel.color} text-xs px-2.5 py-1 rounded-lg font-bold`}>
                      {riskLabel.text}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 font-medium line-clamp-2">
                    "{issue.snippet}"
                  </p>
                </div>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  isExpanded ? 'bg-gray-200' : 'bg-gray-100'
                }`}>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-gray-600" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </div>
              </button>

              {isExpanded && (
                <div className="px-5 pb-5 pt-2 bg-gray-50 border-t border-gray-100">
                  <div className="ml-14 space-y-4">
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {issue.explanation}
                    </p>
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                      <p className="text-sm text-blue-800">
                        <span className="font-bold">👤 Human should check: </span>
                        <span>{issue.humanCheckHint}</span>
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
