
import React, { useState } from 'react';
import { Ship, Alert, ShipType, VtsAction, LogEntry } from '../types';
import { Ship as ShipIcon, Anchor, Wind, Navigation, AlertTriangle, ShieldAlert, Radio, Mic, Hand, Play, Anchor as TugIcon, MessageSquare, Shield, EyeOff, Zap, Search, Siren, Waves } from 'lucide-react';

export const ControlPanel: React.FC<{
  ships: Ship[],
  onSelect: (id: string) => void,
  selectedId: string | null,
  alerts: Alert[],
  logs: LogEntry[]
}> = ({ ships, onSelect, selectedId, alerts, logs }) => {

  // Risk display threshold
  const sortedShips = [...ships].sort((a, b) => b.riskFactor - a.riskFactor);
  const highRiskCount = ships.filter(s => s.riskFactor > 0.8).length;

  const getRiskColor = (factor: number) => {
    if (factor > 0.85) return 'text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]';
    if (factor > 0.5) return 'text-amber-500';
    return 'text-emerald-400';
  };

  return (
    <div className="absolute top-0 left-0 h-full w-80 bg-slate-950/85 backdrop-blur-md border-r border-cyan-900/30 flex flex-col z-20 pointer-events-auto font-mono text-xs shadow-2xl">
      <div className="p-4 border-b border-cyan-900/30 bg-black/20">
        <h1 className="text-sm font-bold text-cyan-400 tracking-widest flex items-center gap-2 mb-1">
          <Radio className="w-4 h-4 text-cyan-500" />
          VTS CONTROL <span className="text-[10px] text-slate-500">SYS.2.8</span>
        </h1>
        <div className="text-[9px] text-slate-500 uppercase">Traffic Management Interface</div>
      </div>

      <div className="p-3 grid grid-cols-2 gap-2">
        <div className="bg-slate-900/50 p-2 rounded border border-slate-800/50">
          <div className="text-slate-500 text-[9px] uppercase tracking-tighter mb-1">Sector Status</div>
          <div className={`text-sm font-bold ${highRiskCount > 0 ? 'text-red-500 animate-pulse' : 'text-emerald-400'}`}>
            {highRiskCount > 0 ? '⚠ CRITICAL' : '● SECURE'}
          </div>
        </div>
        <div className="bg-slate-900/50 p-2 rounded border border-slate-800/50">
          <div className="text-slate-500 text-[9px] uppercase tracking-tighter mb-1">Active Tracks</div>
          <div className="text-sm font-bold text-blue-400">{ships.length} VESSELS</div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto min-h-0 border-y border-cyan-900/20">
        <div className="p-2 sticky top-0 bg-slate-950/95 text-[9px] font-bold text-cyan-600 border-b border-cyan-900/20 flex justify-between z-10 backdrop-blur">
          <span>TRACK LIST</span>
          <span>RISK FACTOR</span>
        </div>
        <div className="divide-y divide-slate-800/40">
          {sortedShips.map(ship => (
            <div
              key={ship.id}
              onClick={() => onSelect(ship.id)}
              className={`p-3 cursor-pointer hover:bg-cyan-950/30 transition-colors border-l-2 ${selectedId === ship.id ? 'bg-cyan-950/50 border-cyan-400' : 'border-transparent'}`}
            >
              <div className="flex justify-between items-center">
                <div className="flex flex-col overflow-hidden">
                  <span className={`font-bold text-xs truncate ${ship.riskFactor > 0.8 ? 'text-red-400' : 'text-slate-300'}`}>{ship.name}</span>
                  <span className="text-[9px] text-slate-500 uppercase tracking-wider">{ship.type} • {ship.speed.toFixed(1)}kn</span>
                </div>
                <div className={`font-mono text-xs font-bold ${getRiskColor(ship.riskFactor)}`}>
                  {ship.riskFactor > 0.25 ? `${(ship.riskFactor * 100).toFixed(0)}%` : '--'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="h-48 border-t border-cyan-900/30 bg-black/40 flex flex-col p-2">
        <div className="text-[9px] font-bold text-slate-500 mb-2 flex items-center gap-1 uppercase">
          <ShieldAlert size={10} className="text-amber-500" /> System Alerts
        </div>
        <div className="flex-1 overflow-y-auto space-y-1">
          {alerts.map(alert => (
            <div key={alert.id} className="text-[9px] p-2 rounded border border-red-900/30 bg-red-950/20 text-red-400 font-mono">
              <span className="font-bold text-red-500">[{alert.timestamp.toLocaleTimeString()}]</span> {alert.message}
            </div>
          ))}
          {alerts.length === 0 && (
            <div className="h-full flex items-center justify-center text-[10px] text-slate-700 italic">SYSTEM OPTINAL</div>
          )}
        </div>
      </div>
    </div>
  );
};

export const DetailPanel: React.FC<{
  ship: Ship | null,
  onClose: () => void,
  onAction: (shipId: string, action: VtsAction) => void
}> = ({ ship, onClose, onAction }) => {
  if (!ship) return null;

  const getRiskGradient = (factor: number) => {
    if (factor > 0.85) return 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.6)]';
    if (factor > 0.5) return 'bg-orange-500';
    return 'bg-emerald-500';
  };

  const displayRisk = ship.riskFactor > 0.25 ? ship.riskFactor : 0;

  return (
    <div className="absolute top-4 right-4 w-80 bg-slate-950/90 backdrop-blur-xl border border-cyan-500/30 shadow-[0_0_30px_rgba(0,0,0,0.5)] flex flex-col z-30 pointer-events-auto overflow-hidden text-slate-300 rounded font-mono">
      <div className={`h-1 ${ship.riskFactor > 0.8 ? 'bg-red-500 animate-pulse' : 'bg-cyan-500'}`} />
      <div className="p-4 flex justify-between items-start bg-gradient-to-b from-cyan-950/20 to-transparent">
        <div>
          <div className="text-[9px] text-cyan-400/80 font-bold tracking-widest uppercase mb-1">VESSEL DETAILS</div>
          <h2 className="text-xl font-bold text-white leading-tight drop-shadow-md">{ship.name}</h2>
          <div className="text-[10px] text-slate-400 mt-1">{ship.type} • IMO {ship.mmsi}</div>
        </div>
        <button onClick={onClose} className="text-slate-500 hover:text-white p-1">✕</button>
      </div>

      <div className="px-4 py-3 bg-black/20 grid grid-cols-3 gap-2 border-y border-cyan-900/20">
        <div className="text-center border-r border-slate-800/50">
          <div className="text-[8px] text-slate-500 uppercase">Draft</div>
          <div className="text-sm font-bold text-white">{ship.draft}m</div>
        </div>
        <div className="text-center border-r border-slate-800/50">
          <div className="text-[8px] text-slate-500 uppercase">Speed</div>
          <div className="text-sm font-bold text-emerald-400">{ship.speed.toFixed(1)}kn</div>
        </div>
        <div className="text-center">
          <div className="text-[8px] text-slate-500 uppercase">Heading</div>
          <div className="text-sm font-bold text-blue-400">{ship.heading.toFixed(0)}°</div>
        </div>
      </div>

      <div className="p-4">
        <div className="flex justify-between text-[9px] text-slate-500 mb-1 uppercase font-bold tracking-widest">
          <span>Collision Risk Analysis</span>
          <span className={displayRisk > 0.8 ? 'text-red-500' : 'text-slate-400'}>{(displayRisk * 100).toFixed(0)}%</span>
        </div>
        <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
          <div
            className={`h-full transition-all duration-700 ease-out ${getRiskGradient(displayRisk)}`}
            style={{ width: `${displayRisk * 100}%` }}
          />
        </div>
      </div>

      <div className="p-4 grid grid-cols-2 gap-2 pt-0">
        <button onClick={() => onAction(ship.id, 'MAKE_WAY')} className="col-span-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 p-2 rounded-sm text-[10px] font-bold flex items-center justify-center gap-2 transition-all">
          <Siren size={12} /> INITIATE CLEARANCE (MAKAS)
        </button>
        <button onClick={() => onAction(ship.id, 'STOP')} className="bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/30 p-2 rounded-sm text-[10px] font-bold transition-all">STOP ENGINE</button>
        <button onClick={() => onAction(ship.id, 'WARNING')} className="bg-amber-600/20 hover:bg-amber-600/30 text-amber-400 border border-amber-500/30 p-2 rounded-sm text-[10px] font-bold transition-all">WARN VESSEL</button>
        <button onClick={() => onAction(ship.id, 'SILENCE')} className="col-span-2 bg-slate-800 hover:bg-slate-700 text-slate-400 border border-slate-600 p-2 rounded-sm text-[10px] font-bold flex items-center justify-center gap-2 transition-all">
          <Mic size={12} /> RADIO SILENCE
        </button>
      </div>
    </div>
  );
};
