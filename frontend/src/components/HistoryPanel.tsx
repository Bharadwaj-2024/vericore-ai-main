import { Clock, History } from 'lucide-react';
import { HistoryItem } from '../types';

interface HistoryPanelProps {
  history: HistoryItem[];
}

const getLabelStyle = (label: string) => {
  switch (label) {
    case 'High':
      return 'bg-emerald-500 text-white';
    case 'Medium':
      return 'bg-amber-500 text-white';
    case 'Low':
      return 'bg-red-500 text-white';
    default:
      return 'bg-gray-500 text-white';
  }
};

const formatTime = (timestamp: string) => {
  const date = new Date(timestamp);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

const getContextEmoji = (contextType: string) => {
  switch (contextType) {
    case 'legal':
      return '⚖️';
    case 'finance':
      return '📊';
    case 'compliance':
      return '📋';
    default:
      return '📄';
  }
};

export function HistoryPanel({ history }: HistoryPanelProps) {
  if (history.length === 0) {
    return (
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 p-8 shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
            <History className="w-5 h-5 text-gray-500" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800">Analysis History</h3>
            <p className="text-sm text-gray-500">Your recent trust checks</p>
          </div>
        </div>
        <div className="text-center py-12 text-gray-500">
          <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Clock className="w-8 h-8 text-gray-400" />
          </div>
          <p className="font-medium text-gray-600">No analyses yet</p>
          <p className="text-sm mt-1">Run a trust check to see history</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 p-6 shadow-lg">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
            <History className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-800">Analysis History</h3>
            <p className="text-sm text-gray-500">Your recent trust checks</p>
          </div>
        </div>
        <span className="px-4 py-2 bg-gray-100 text-gray-600 rounded-full text-sm font-semibold">
          {history.length} checks
        </span>
      </div>

      <div className="space-y-3">
        {history.slice(0, 5).map((item) => (
          <div 
            key={item.id} 
            className="flex items-center gap-4 p-4 bg-gray-50/80 hover:bg-gray-100/80 rounded-xl transition-colors"
          >
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-xl">
              {getContextEmoji(item.contextType)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 truncate">{item.inputPreview}</p>
              <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-2">
                <span className="capitalize">{item.contextType}</span>
                <span>•</span>
                <span>{formatTime(item.timestamp)}</span>
              </p>
            </div>
            <div className={`${getLabelStyle(item.label)} px-3 py-1.5 rounded-lg text-sm font-bold min-w-[60px] text-center`}>
              {item.score}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
