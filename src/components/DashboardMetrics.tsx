import React from 'react';
import { ShieldCheck, Target, TrendingUp, AlertTriangle } from 'lucide-react';

export default function DashboardMetrics() {
  const metrics = [
    {
      title: "Female Vendor Approvals",
      value: "+37.5%",
      subtext: "vs Traditional Model",
      icon: TrendingUp,
      color: "text-emerald-600",
      bg: "bg-emerald-100"
    },
    {
      title: "Portfolio Default Risk",
      value: "2.5%",
      subtext: "Target < 3.0%",
      icon: Target,
      color: "text-blue-600",
      bg: "bg-blue-100"
    },
    {
      title: "Governance Status",
      value: "Active",
      subtext: "Adversarial Debiasing On",
      icon: ShieldCheck,
      color: "text-indigo-600",
      bg: "bg-indigo-100"
    },
    {
      title: "SASRA Compliance",
      value: "Compliant",
      subtext: "NPL limits maintained",
      icon: AlertTriangle,
      color: "text-emerald-700",
      bg: "bg-emerald-100"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {metrics.map((m, i) => (
        <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-start space-x-4">
          <div className={`p-3 rounded-lg ${m.bg} ${m.color}`}>
            <m.icon className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">{m.title}</p>
            <h3 className="text-2xl font-bold text-gray-900 mt-1">{m.value}</h3>
            <p className="text-xs text-gray-400 mt-1">{m.subtext}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
