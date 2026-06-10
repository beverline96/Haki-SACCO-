import React, { useState } from 'react';
import { mockApplicants } from '../data/mockData';
import { formatCurrency } from '../lib/utils';
import { Play, CheckCircle, XCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { AgentDecision, ApplicantProfile } from '../types';
import { motion } from 'motion/react';

export default function LoanSimulator() {
  const [selectedApplicant, setSelectedApplicant] = useState<ApplicantProfile | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [decisions, setDecisions] = useState<AgentDecision[]>([]);
  const [finalStatus, setFinalStatus] = useState<'pending' | 'approved' | 'rejected'>('pending');

  const runSimulation = (applicant: ApplicantProfile) => {
    setIsSimulating(true);
    setDecisions([]);
    setFinalStatus('pending');
    
    // Simulate Agent 1: Alternative Data
    setTimeout(() => {
      const altScore = applicant.monthlyRevenue > 30000 && applicant.supplierPaymentConsistency > 80 ? 85 : 50;
      setDecisions(prev => [...prev, {
        agentName: "Alternative Data Engine",
        status: altScore > 60 ? 'approved' : 'rejected',
        score: altScore,
        reason: `M-Pesa velocity (${applicant.mPesaTransactionVelocity}/mo) + ${applicant.supplierPaymentConsistency}% supplier consistency indicates strong informal cashflow.`
      }]);
    }, 1000);

    // Simulate Agent 2: Ethical Bias Monitor
    setTimeout(() => {
      let biasScore = 90;
      let reason = `Collateral requirements dynamically relaxed for ${applicant.gender} Micro-SME. Weighted alternative data to compensate.`;
      
      if (applicant.gender === 'Female' && applicant.collateralValue === 0) {
         reason = `Collateral bias neutralized. Approved on business velocity instead of traditional title deeds.`;
      }

      setDecisions(prev => [...prev, {
        agentName: "Ethical Bias Monitor",
        status: 'approved',
        score: biasScore,
        reason
      }]);
    }, 2500);

    // Simulate Agent 3: Compliance Oracle
    setTimeout(() => {
      const riskScore = applicant.communityTrustScore;
      const isCompliant = riskScore > 70;
      setDecisions(prev => [...prev, {
        agentName: "SASRA Oracle",
        status: isCompliant ? 'approved' : 'flagged',
        score: riskScore,
        reason: `Exposure limited to 15% of applicant's annual revenue. Default risk projected at <2.5%. Compliant.`
      }]);
    }, 4000);

    // Final Decision
    setTimeout(() => {
      const isApproved = applicant.communityTrustScore > 70 && applicant.monthlyRevenue > 20000;
      setFinalStatus(isApproved ? 'approved' : 'rejected');
      setIsSimulating(false);
    }, 4500);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm flex flex-col md:flex-row min-h-[600px]">
      {/* Left panel - Selection */}
      <div className="w-full md:w-1/3 border-r border-gray-100 p-6 bg-gray-50/50">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Select Applicant</h2>
        <div className="space-y-3">
          {mockApplicants.map(app => (
            <button
              key={app.id}
              onClick={() => { setSelectedApplicant(app); setDecisions([]); setFinalStatus('pending'); }}
              className={`w-full text-left p-4 rounded-xl border transition-all ${
                selectedApplicant?.id === app.id ? 'border-emerald-500 bg-emerald-50' : 'border-gray-200 bg-white hover:border-emerald-300'
              }`}
            >
              <h3 className="font-bold text-gray-900">{app.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{app.businessType}</p>
              <div className="mt-3 flex gap-2">
                <span className="text-[10px] font-medium bg-gray-100 px-2 py-1 rounded text-gray-600">
                  {formatCurrency(app.monthlyRevenue)} rev/mo
                </span>
                <span className="text-[10px] font-medium bg-gray-100 px-2 py-1 rounded text-gray-600">
                  {app.collateralValue === 0 ? 'No Collateral' : 'Collateralized'}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right panel - Simulation */}
      <div className="w-full md:w-2/3 p-6 flex flex-col">
        {!selectedApplicant ? (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
            <RefreshCw className="w-12 h-12 mb-4 opacity-20" />
            <p>Select an applicant to run the AI ecosystem simulation</p>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center pb-4 border-b border-gray-100 mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Evaluating: {selectedApplicant.name}</h2>
                <div className="text-sm text-gray-500 mt-1 flex gap-4">
                  <span>CRB: {selectedApplicant.traditionalCreditScore || 'N/A'}</span>
                  <span>M-Pesa Vel: {selectedApplicant.mPesaTransactionVelocity}/m</span>
                </div>
              </div>
              <button 
                onClick={() => runSimulation(selectedApplicant)}
                disabled={isSimulating}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-medium flex items-center space-x-2 transition-colors disabled:opacity-50"
              >
                {isSimulating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
                <span>{isSimulating ? 'Evaluating...' : 'Run Simulation'}</span>
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto">
              {decisions.map((decision, idx) => (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={idx} 
                  className="bg-white border text-sm border-gray-200 p-4 rounded-xl flex items-start space-x-4 shadow-sm"
                >
                  <div className="mt-0.5">
                    {decision.status === 'approved' ? <CheckCircle className="w-5 h-5 text-emerald-500" /> : 
                     decision.status === 'rejected' ? <XCircle className="w-5 h-5 text-red-500" /> :
                     <AlertCircle className="w-5 h-5 text-amber-500" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-gray-900">{decision.agentName}</h4>
                      <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded text-gray-600">Score: {decision.score}/100</span>
                    </div>
                    <p className="text-gray-600 mt-1 leading-relaxed">{decision.reason}</p>
                  </div>
                </motion.div>
              ))}
              
              {isSimulating && decisions.length < 3 && (
                <div className="flex items-center space-x-3 text-sm text-gray-400 py-4 px-2">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Agent processing...</span>
                </div>
              )}

              {finalStatus !== 'pending' && !isSimulating && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`mt-8 p-6 rounded-xl border-2 flex flex-col items-center text-center ${
                    finalStatus === 'approved' 
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                    : 'border-red-500 bg-red-50 text-red-900'
                  }`}
                >
                  <h3 className="text-xl font-bold mb-2">
                    {finalStatus === 'approved' ? 'Loan Approved' : 'Loan Declined'}
                  </h3>
                  <p className="font-medium opacity-80">
                    {finalStatus === 'approved' 
                      ? `Recommended Limit: ${formatCurrency(selectedApplicant.monthlyRevenue * 1.5)} at 3.5% pm` 
                      : 'High risk exposure detected outside SASRA limits.'}
                  </p>
                </motion.div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
