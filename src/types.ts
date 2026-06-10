export type ViewState = 'overview' | 'simulator' | 'governance';

export interface ApplicantProfile {
  id: string;
  name: string;
  businessType: string;
  gender: 'Female' | 'Male';
  traditionalCreditScore: number; // 300-850
  collateralValue: number; // KES
  monthlyRevenue: number; // estimated from M-Pesa KES
  mPesaTransactionVelocity: number; // tx/month
  supplierPaymentConsistency: number; // 0-100%
  communityTrustScore: number; // 0-100
}

export interface AgentDecision {
  agentName: string;
  status: 'pending' | 'approved' | 'rejected' | 'flagged';
  score: number;
  reason: string;
  recommendation?: string;
}

export interface SimulationResult {
  applicantId: string;
  decisions: AgentDecision[];
  finalDecision: 'approved' | 'rejected' | 'manual_review';
  interestRate?: number;
  loanLimit?: number;
}
