import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { mockPerformanceData, mockBiasData } from '../data/mockData';

export default function GovernancePanel() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
      {/* Portfolio Performance */}
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900 mb-1">Portfolio Approvals vs Default Risk</h2>
        <p className="text-xs text-gray-500 mb-6">Tracking female vendor loan volume against NPL (SASRA target &lt; 5%)</p>
        
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockPerformanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorApprovals" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorDefaults" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
              <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
              <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '12px' }}/>
              <Area yAxisId="left" type="monotone" name="Female Approvals (Vol)" dataKey="femaleApprovals" stroke="#10b981" fillOpacity={1} fill="url(#colorApprovals)" />
              <Area yAxisId="right" type="monotone" name="Default Rate (%)" dataKey="simulatedDefault" stroke="#ef4444" fillOpacity={1} fill="url(#colorDefaults)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bias Mitigation Shift */}
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900 mb-1">Algorithmic Weighting Shift</h2>
        <p className="text-xs text-gray-500 mb-6">How Adversarial Debiasing reweights traditional credit models</p>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={mockBiasData}
              layout="vertical"
              margin={{ top: 0, right: 10, left: 20, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f3f4f6" />
              <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
              <YAxis dataKey="metric" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#374151' }} width={120} />
              <Tooltip cursor={{ fill: '#f3f4f6' }} contentStyle={{ borderRadius: '8px' }} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }}/>
              <Bar dataKey="traditional" name="Traditional Model" fill="#d1d5db" radius={[0, 4, 4, 0]} barSize={16} />
              <Bar dataKey="ethicalAI" name="Haki AI Model" fill="#4f46e5" radius={[0, 4, 4, 0]} barSize={16} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
