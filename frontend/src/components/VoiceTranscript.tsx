import { Mic, MessageSquare } from 'lucide-react';

interface VoiceTranscriptProps {
  voiceSummary: string;
  voiceTranscript: string;
}

export function VoiceTranscript({ voiceSummary, voiceTranscript }: VoiceTranscriptProps) {
  return (
    <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="bg-purple-100 p-2 rounded-lg">
          <Mic className="w-5 h-5 text-purple-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-800">Voice Audit Transcript</h3>
        <span className="bg-purple-100 text-purple-700 text-xs px-2 py-0.5 rounded-full">
          Simulated
        </span>
      </div>

      <div className="bg-white rounded-lg p-4 border border-purple-100">
        <div className="space-y-3">
          {/* User Query */}
          <div className="flex items-start gap-3">
            <div className="bg-gray-100 p-1.5 rounded-full">
              <MessageSquare className="w-4 h-4 text-gray-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">User</p>
              <p className="text-sm text-gray-700">{voiceTranscript || "Is this AI answer safe to use?"}</p>
            </div>
          </div>

          {/* VibeTrust Response */}
          <div className="flex items-start gap-3">
            <div className="bg-brand-100 p-1.5 rounded-full">
              <Mic className="w-4 h-4 text-brand-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">VibeTrust</p>
              <p className="text-sm text-gray-700">{voiceSummary}</p>
            </div>
          </div>
        </div>
      </div>

      <p className="text-xs text-gray-500 mt-3 flex items-center gap-1">
        <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></span>
        Voice audit feature ready for enterprise deployment
      </p>
    </div>
  );
}
