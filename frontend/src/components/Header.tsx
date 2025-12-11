import { Shield, Sparkles } from 'lucide-react';

interface HeaderProps {
  isConnected: boolean;
}

export function Header({ isConnected }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-slate-900 via-brand-900 to-indigo-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-gradient-to-br from-brand-400 to-indigo-500 p-2.5 rounded-xl shadow-lg shadow-brand-500/30">
              <Shield className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl font-bold flex items-center gap-3">
                VibeTrust AI Guardian
                <span className="text-[10px] bg-gradient-to-r from-amber-400 to-orange-400 text-slate-900 px-2.5 py-1 rounded-full font-bold uppercase tracking-wide">
                  Beta
                </span>
              </h1>
              <p className="text-slate-400 text-sm mt-0.5">
                Enterprise AI Trust & Compliance Layer
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className={`flex items-center gap-2.5 text-sm font-medium px-4 py-2 rounded-full ${
              isConnected 
                ? 'bg-emerald-500/20 text-emerald-300' 
                : 'bg-red-500/20 text-red-300'
            }`}>
              <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-emerald-400' : 'bg-red-400'} animate-pulse`}></span>
              {isConnected ? 'Connected' : 'Offline'}
            </div>
            <div className="hidden md:flex items-center gap-2 text-slate-300 text-sm bg-white/5 px-4 py-2 rounded-full">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Multi-Model AI</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
