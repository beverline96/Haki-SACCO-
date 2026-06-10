import React, { useState } from 'react';
import DashboardMetrics from './components/DashboardMetrics';
import EcosystemDiagram from './components/EcosystemDiagram';
import LoanSimulator from './components/LoanSimulator';
import GovernancePanel from './components/GovernancePanel';
import { ShieldCheck, LayoutDashboard, Database, Activity } from 'lucide-react';
import { ViewState } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<ViewState>('overview');

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-emerald-200">
      {/* Top Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">Haki SACCO <span className="text-emerald-600 font-medium">AI Model</span></h1>
          </div>
          <div className="flex items-center space-x-2 text-sm font-medium text-gray-500 bg-gray-100 p-1 rounded-lg">
            <button 
              onClick={() => setActiveTab('overview')}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-md transition-colors ${activeTab === 'overview' ? 'bg-white shadow-sm text-gray-900' : 'hover:text-gray-900'}`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span className="hidden sm:inline">Overview</span>
            </button>
            <button 
              onClick={() => setActiveTab('simulator')}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-md transition-colors ${activeTab === 'simulator' ? 'bg-white shadow-sm text-gray-900' : 'hover:text-gray-900'}`}
            >
              <Database className="w-4 h-4" />
              <span className="hidden sm:inline">Simulation</span>
            </button>
            <button 
              onClick={() => setActiveTab('governance')}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-md transition-colors ${activeTab === 'governance' ? 'bg-white shadow-sm text-gray-900' : 'hover:text-gray-900'}`}
            >
              <Activity className="w-4 h-4" />
              <span className="hidden sm:inline">Governance & SASRA</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <DashboardMetrics />
            <EcosystemDiagram />
            <GovernancePanel />
          </div>
        )}

        {activeTab === 'simulator' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-6">
              <h2 className="text-2xl font-bold">Interactive Evaluation</h2>
              <p className="text-gray-500 mt-1">Simulate real-world applicants (e.g., Market Vendors, Shop Owners) through the Multi-Agent pipeline.</p>
            </div>
            <LoanSimulator />
          </div>
        )}

        {activeTab === 'governance' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-6">
              <h2 className="text-2xl font-bold">Governance & Compliance</h2>
              <p className="text-gray-500 mt-1">Live tracking of demographic parity, adversarial debiasing shifts, and SASRA NPL (Non-Performing Loan) reporting.</p>
            </div>
            <GovernancePanel />
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm mt-8">
              <h3 className="font-bold text-lg mb-4">SASRA Regulation Compliance Checklist</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Systematic Bias Neutralization</p>
                    <p className="text-sm text-gray-500">Ensures ECOA compliance by artificially re-weighting non-traditional data for undocumented segments.</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Default Risk Cap (Target: &lt; 3%)</p>
                    <p className="text-sm text-gray-500">Meets regulatory bounds for portfolio-at-risk (PAR &gt; 30 days) within informal markets.</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium">Explainable AI Audit Trails</p>
                    <p className="text-sm text-gray-500">Every agent output is logged sequentially for transparent dispute resolution.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
