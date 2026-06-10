import React from 'react';
import { Database, ShieldAlert, Scale, GraduationCap, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function EcosystemDiagram() {
  const agents = [
    {
      id: "agent-1",
      name: "Alternative Data Engine",
      role: "The Validator",
      desc: "Ingests M-Pesa velocity & supplier payments.",
      icon: Database,
      color: "border-blue-200 bg-blue-50 text-blue-700"
    },
    {
      id: "agent-2",
      name: "Ethical Bias Monitor",
      role: "The Fairness Guard",
      desc: "Neutralizes demographic & collateral bias.",
      icon: ShieldAlert,
      color: "border-indigo-200 bg-indigo-50 text-indigo-700"
    },
    {
      id: "agent-3",
      name: "Compliance Oracle",
      role: "The Assessor",
      desc: "Calculates SASRA NPL exposure risk.",
      icon: Scale,
      color: "border-emerald-200 bg-emerald-50 text-emerald-700"
    },
    {
      id: "agent-4",
      name: "Financial Coach",
      role: "The Educator",
      desc: "LLM-driven post-loan repayment nudges.",
      icon: GraduationCap,
      color: "border-amber-200 bg-amber-50 text-amber-700"
    }
  ];

  return (
    <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm mb-8">
      <div className="mb-6">
        <h2 className="text-lg font-bold text-gray-900">Multi-Agent Ecosystem Architecture</h2>
        <p className="text-sm text-gray-500">How the pipeline orchestrates ethical approvals</p>
      </div>
      
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex-shrink-0 w-32 h-32 rounded-full border-4 border-dashed border-gray-200 flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <span className="block text-xs font-bold text-gray-500">Input</span>
            <span className="block text-sm font-medium text-gray-900">Applicant Data</span>
          </div>
        </div>

        <ArrowRight className="w-6 h-6 text-gray-300 hidden md:block" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-grow">
          {agents.map((agent, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              key={agent.id} 
              className={`p-4 rounded-xl border ${agent.color} flex flex-col`}
            >
              <div className="flex items-center space-x-3 mb-2">
                <agent.icon className="w-5 h-5 flex-shrink-0" />
                <h3 className="font-bold text-sm">{agent.name}</h3>
              </div>
              <p className="text-xs font-medium uppercase tracking-wider opacity-80 mb-1">{agent.role}</p>
              <p className="text-xs opacity-90">{agent.desc}</p>
            </motion.div>
          ))}
        </div>

        <ArrowRight className="w-6 h-6 text-gray-300 hidden md:block" />

        <div className="flex-shrink-0 w-32 h-32 rounded-full border-4 border-solid border-emerald-500 flex items-center justify-center bg-emerald-50">
          <div className="text-center">
            <span className="block text-xs font-bold text-emerald-600">Output</span>
            <span className="block text-sm font-bold text-emerald-900">Loan Approval</span>
          </div>
        </div>
      </div>
    </div>
  );
}
