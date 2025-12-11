import { BarChart3, AlertTriangle, DollarSign, Activity, TrendingUp, Shield } from 'lucide-react';
import { DashboardStats } from '../types';

interface RiskDashboardProps {
  stats: DashboardStats;
}

export function RiskDashboard({ stats }: RiskDashboardProps) {
  const formatCurrency = (amount: number) => {
    if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(1)}M`;
    } else if (amount >= 1000) {
      return `$${(amount / 1000).toFixed(0)}K`;
    }
    return `$${amount}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl flex items-center justify-center shadow-lg">
            <BarChart3 className="w-6 h-6 text-brand-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Risk Dashboard</h2>
            <p className="text-sm text-gray-500">Real-time compliance monitoring</p>
          </div>
        </div>
        <span className="px-4 py-2 bg-gradient-to-r from-amber-100 to-orange-100 text-amber-700 rounded-full text-sm font-semibold">
          🔥 Live Demo
        </span>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Checks Today */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-100 shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Activity className="w-6 h-6 text-blue-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-4xl font-black text-gray-800">{stats.checksToday}</p>
          <p className="text-sm text-gray-500 mt-1 font-medium">Checks Today</p>
        </div>

        {/* High Risk Rate */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-100 shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-amber-600" />
            </div>
            <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full font-semibold">Monitored</span>
          </div>
          <p className="text-4xl font-black text-gray-800">{stats.highRiskPercentage}%</p>
          <p className="text-sm text-gray-500 mt-1 font-medium">High-Risk Rate</p>
        </div>

        {/* Fines Avoided */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-100 shadow-lg hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-emerald-600" />
            </div>
            <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full font-semibold">Saved</span>
          </div>
          <p className="text-4xl font-black text-emerald-600">{formatCurrency(stats.estimatedFinesAvoided)}</p>
          <p className="text-sm text-gray-500 mt-1 font-medium">Est. Fines Avoided</p>
        </div>

        {/* Trust Score Average */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 shadow-xl text-white">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-brand-400" />
            </div>
            <span className="text-xs bg-brand-500/30 text-brand-300 px-2 py-1 rounded-full font-semibold">Protected</span>
          </div>
          <p className="text-4xl font-black">Enterprise</p>
          <p className="text-sm text-gray-400 mt-1 font-medium">Grade Security</p>
        </div>
      </div>
    </div>
  );
}
