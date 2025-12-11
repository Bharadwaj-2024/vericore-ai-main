import { CheckCircle, AlertTriangle, XCircle, TrendingUp, TrendingDown, Minus, Shield } from 'lucide-react';

interface TrustScoreCardProps {
  score: number;
  label: 'High' | 'Medium' | 'Low';
}

export function TrustScoreCard({ score, label }: TrustScoreCardProps) {
  const getColorClass = () => {
    switch (label) {
      case 'High':
        return {
          bg: 'bg-gradient-to-br from-emerald-50 to-green-50',
          border: 'border-emerald-200',
          text: 'text-emerald-700',
          chip: 'bg-emerald-500 text-white',
          ring: 'stroke-emerald-500',
          glow: 'shadow-emerald-500/20',
        };
      case 'Medium':
        return {
          bg: 'bg-gradient-to-br from-amber-50 to-yellow-50',
          border: 'border-amber-200',
          text: 'text-amber-700',
          chip: 'bg-amber-500 text-white',
          ring: 'stroke-amber-500',
          glow: 'shadow-amber-500/20',
        };
      case 'Low':
        return {
          bg: 'bg-gradient-to-br from-red-50 to-rose-50',
          border: 'border-red-200',
          text: 'text-red-700',
          chip: 'bg-red-500 text-white',
          ring: 'stroke-red-500',
          glow: 'shadow-red-500/20',
        };
    }
  };

  const getIcon = () => {
    switch (label) {
      case 'High':
        return <CheckCircle className="w-5 h-5" />;
      case 'Medium':
        return <AlertTriangle className="w-5 h-5" />;
      case 'Low':
        return <XCircle className="w-5 h-5" />;
    }
  };

  const getRecommendation = () => {
    switch (label) {
      case 'High':
        return { text: 'Safe to proceed with light review', icon: <TrendingUp className="w-5 h-5" />, color: 'text-emerald-600' };
      case 'Medium':
        return { text: 'Requires human verification', icon: <Minus className="w-5 h-5" />, color: 'text-amber-600' };
      case 'Low':
        return { text: 'High risk – escalate immediately', icon: <TrendingDown className="w-5 h-5" />, color: 'text-red-600' };
    }
  };

  const colors = getColorClass();
  const recommendation = getRecommendation();
  
  const circumference = 2 * Math.PI * 52;
  const dashOffset = circumference - (score / 100) * circumference;

  return (
    <div className={`${colors.bg} ${colors.border} border-2 rounded-3xl p-8 shadow-xl ${colors.glow}`}>
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/80 rounded-xl flex items-center justify-center shadow-sm">
            <Shield className="w-5 h-5 text-gray-600" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">Trust Score</h3>
            <p className="text-sm text-gray-500">Multi-model consensus result</p>
          </div>
        </div>
        <span className={`${colors.chip} px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 shadow-lg`}>
          {getIcon()}
          {label} Trust
        </span>
      </div>

      <div className="flex items-center gap-8">
        {/* Score Ring */}
        <div className="relative w-32 h-32 flex-shrink-0">
          <svg className="w-32 h-32 transform -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="52"
              stroke="currentColor"
              strokeWidth="10"
              fill="none"
              className="text-white/60"
            />
            <circle
              cx="64"
              cy="64"
              r="52"
              strokeWidth="10"
              fill="none"
              className={`${colors.ring} score-ring`}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              style={{ '--score-offset': dashOffset } as React.CSSProperties}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-4xl font-black ${colors.text}`}>{score}</span>
            <span className="text-xs text-gray-500 font-medium">/100</span>
          </div>
        </div>

        {/* Recommendation */}
        <div className="flex-1 space-y-4">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Recommendation</p>
            <div className={`${recommendation.color} font-bold text-lg flex items-center gap-2`}>
              {recommendation.icon}
              {recommendation.text}
            </div>
          </div>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-white/60 rounded-lg text-xs font-medium text-gray-600">GPT ✓</span>
            <span className="px-3 py-1 bg-white/60 rounded-lg text-xs font-medium text-gray-600">Claude ✓</span>
            <span className="px-3 py-1 bg-white/60 rounded-lg text-xs font-medium text-gray-600">Llama ✓</span>
          </div>
        </div>
      </div>
    </div>
  );
}
