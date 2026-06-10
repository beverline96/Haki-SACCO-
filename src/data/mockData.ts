import { ApplicantProfile } from '../types';

export const mockApplicants: ApplicantProfile[] = [
  {
    id: 'A001',
    name: 'Mama Njeri (Market Vendor)',
    businessType: 'Fresh Produce',
    gender: 'Female',
    traditionalCreditScore: 0, // No CRB history
    collateralValue: 0, // No logbook or title deed
    monthlyRevenue: 45000,
    mPesaTransactionVelocity: 350,
    supplierPaymentConsistency: 95,
    communityTrustScore: 88,
  },
  {
    id: 'A002',
    name: 'Ochieng (Electronics Shop)',
    businessType: 'Retail',
    gender: 'Male',
    traditionalCreditScore: 620,
    collateralValue: 150000,
    monthlyRevenue: 120000,
    mPesaTransactionVelocity: 80,
    supplierPaymentConsistency: 70,
    communityTrustScore: 75,
  },
  {
    id: 'A003',
    name: 'Amina (Salon Owner)',
    businessType: 'Beauty & Cosmetics',
    gender: 'Female',
    traditionalCreditScore: 500, // Poor CRB from a late microloan 3 years ago
    collateralValue: 20000,
    monthlyRevenue: 60000,
    mPesaTransactionVelocity: 210,
    supplierPaymentConsistency: 90,
    communityTrustScore: 92,
  }
];

export const mockPerformanceData = [
  { month: 'Jan', femaleApprovals: 42, overallDefault: 4.1, simulatedDefault: 4.1 },
  { month: 'Feb', femaleApprovals: 45, overallDefault: 4.2, simulatedDefault: 4.2 },
  { month: 'Mar', femaleApprovals: 48, overallDefault: 3.9, simulatedDefault: 3.9 },
  { month: 'Apr', femaleApprovals: 55, overallDefault: 3.7, simulatedDefault: 3.7 },
  { month: 'May', femaleApprovals: 65, overallDefault: 3.5, simulatedDefault: 3.5 },
  { month: 'Jun', femaleApprovals: 76, overallDefault: 3.1, simulatedDefault: 3.1 }, // AI Deployed
  { month: 'Jul', femaleApprovals: 85, overallDefault: 2.9, simulatedDefault: 2.9 },
  { month: 'Aug', femaleApprovals: 98, overallDefault: 2.6, simulatedDefault: 2.6 },
  { month: 'Sep', femaleApprovals: 105, overallDefault: 2.5, simulatedDefault: 2.5 },
];

export const mockBiasData = [
  { metric: 'Collateral Weight', traditional: 45, ethicalAI: 15 },
  { metric: 'Cashflow Weight', traditional: 25, ethicalAI: 50 },
  { metric: 'Trust/Community', traditional: 5, ethicalAI: 25 },
  { metric: 'Demographic Penalty', traditional: -15, ethicalAI: 0 },
];
