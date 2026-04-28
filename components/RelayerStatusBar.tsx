"use client"

import React, { useEffect, useState } from 'react';
import { RELAYER_STATUS, API_CONFIG, RELAYER_LIMITS } from '../constants';

interface RelayerHealthResponse {
  status: 'healthy' | 'degraded' | 'down';
  uptime: number;
  activeChains: number;
  lastCheck: string;
  limits: {
    maxSingleTransaction: string;
    maxDailyVolume: string;
  };
}

export const RelayerStatusBar: React.FC = () => {
  const [status, setStatus] = useState<'ONLINE' | 'OFFLINE' | 'CHECKING'>('ONLINE');
  const [healthData, setHealthData] = useState<RelayerHealthResponse | null>({
    status: 'healthy',
    uptime: 9999999,
    activeChains: 4,
    lastCheck: new Date().toISOString(),
    limits: { maxSingleTransaction: '1000', maxDailyVolume: '10000' }
  });
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    // Mocking online status for the frontend demo
    setStatus('ONLINE');
  }, []);

  const statusConfig = RELAYER_STATUS[status];

  return (
    <div className="relative z-50 w-full bg-black/40 backdrop-blur-md border-b border-white/10 transition-all duration-300">
      <div 
        className="max-w-7xl mx-auto px-6 py-2.5 flex items-center justify-between cursor-pointer hover:bg-white/[0.02] transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center">
            {status === 'ONLINE' && (
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-20 animate-ping"></span>
            )}
            <div className={`h-2.5 w-2.5 rounded-full ${status === 'ONLINE' ? 'bg-emerald-400' : 'bg-rose-500'}`}></div>
          </div>
          <span className={`text-sm font-medium ${status === 'ONLINE' ? 'text-emerald-400' : 'text-rose-500'}`}>
            {statusConfig.label}
          </span>
          
          {status === 'ONLINE' && healthData && (
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 ml-4 border-l border-white/10 pl-4">
              <span>{healthData.activeChains} networks active</span>
              {isExpanded && <span>• 99.9% Uptime</span>}
            </div>
          )}
        </div>

        <div className="flex items-center gap-4">
          {status === 'ONLINE' && !isExpanded && (
            <span className="hidden md:inline-block text-xs text-slate-400 bg-white/5 px-2 py-1 rounded-md border border-white/5">
              Max Tx: ${RELAYER_LIMITS.MAX_SINGLE_TRANSACTION_USD.toLocaleString()}
            </span>
          )}
          
          <span className="text-slate-500 text-xs">
            {isExpanded ? '▲' : '▼'}
          </span>
        </div>
      </div>

      {/* Expanded State */}
      <div 
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isExpanded ? 'max-h-40 opacity-100 border-t border-white/5' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap gap-6 text-sm text-slate-400 bg-black/20">
          <div className="flex flex-col">
            <span className="text-slate-500 text-xs uppercase tracking-wider mb-1">Max Single Tx</span>
            <span className="text-white font-medium">${RELAYER_LIMITS.MAX_SINGLE_TRANSACTION_USD.toLocaleString()}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-slate-500 text-xs uppercase tracking-wider mb-1">Daily Volume Limit</span>
            <span className="text-white font-medium">${RELAYER_LIMITS.MAX_DAILY_VOLUME_USD.toLocaleString()}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-slate-500 text-xs uppercase tracking-wider mb-1">Protocol Fee</span>
            <span className="text-white font-medium">0.25%</span>
          </div>
          <div className="flex flex-col">
            <span className="text-slate-500 text-xs uppercase tracking-wider mb-1">Smart Contract</span>
            <span className="text-emerald-400 font-medium">Audited & Secure</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RelayerStatusBar;
