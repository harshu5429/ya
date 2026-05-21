import { Shield, AlertTriangle, CheckCircle, XCircle, Info, Zap } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const FraudAlert = ({ result }) => {
  const [animated, setAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(true), 300);
    return () => clearTimeout(timer);
  }, []);

  if (!result) return null;
  const { score, isFlagged, riskLevel, signals, recommendation } = result;

  const cfg = {
    Low:      { color: '#34d399', glow: 'rgba(16,185,129,0.4)',  bg: 'rgba(16,185,129,0.08)',  border: 'rgba(16,185,129,0.25)',  icon: CheckCircle,   stroke: '#34d399',  label: 'Low Risk' },
    Medium:   { color: '#fbbf24', glow: 'rgba(245,158,11,0.4)',  bg: 'rgba(245,158,11,0.08)',  border: 'rgba(245,158,11,0.25)',  icon: AlertTriangle, stroke: '#fbbf24',  label: 'Medium Risk' },
    High:     { color: '#fb923c', glow: 'rgba(251,146,60,0.4)',  bg: 'rgba(251,146,60,0.08)',  border: 'rgba(251,146,60,0.25)',  icon: AlertTriangle, stroke: '#fb923c',  label: 'High Risk' },
    Critical: { color: '#f87171', glow: 'rgba(239,68,68,0.4)',   bg: 'rgba(239,68,68,0.08)',   border: 'rgba(239,68,68,0.25)',   icon: XCircle,       stroke: '#f87171',  label: 'Critical Risk' },
  };
  const c = cfg[riskLevel] || cfg.Low;
  const Icon = c.icon;

  // SVG ring calculation
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = animated ? circumference - (score / 100) * circumference : circumference;

  const riskColors = { high: '#f87171', medium: '#fbbf24', low: '#60a5fa' };

  return (
    <div
      className="card p-6 animate-fade-in-up"
      style={{ animationFillMode: 'forwards', border: `1px solid ${c.border}`, boxShadow: `0 8px 32px rgba(0,0,0,0.3), 0 0 40px ${c.glow.replace('0.4','0.1')}` }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: c.bg, border: `1px solid ${c.border}` }}>
          <Shield size={18} style={{ color: c.color }} />
        </div>
        <div>
          <h3 className="text-white font-bold">AI Fraud Detection</h3>
          <p className="text-gray-500 text-xs">Risk analysis complete</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold"
          style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.color, boxShadow: `0 0 15px ${c.glow}` }}>
          <Icon size={12} />
          {c.label}
        </div>
      </div>

      <div className="flex items-center gap-6 mb-6">
        {/* Animated SVG Ring */}
        <div className="relative flex-shrink-0">
          <svg width="120" height="120" className="fraud-ring-svg">
            <circle cx="60" cy="60" r={radius} className="fraud-ring-bg" />
            <circle
              cx="60" cy="60" r={radius}
              fill="none"
              stroke={c.stroke}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{
                transition: animated ? 'stroke-dashoffset 1.5s cubic-bezier(0.4,0,0.2,1)' : 'none',
                filter: `drop-shadow(0 0 6px ${c.color})`,
              }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-black text-2xl" style={{ color: c.color }}>{score}</span>
            <span className="text-gray-600 text-[10px] font-semibold">/ 100</span>
          </div>
        </div>

        {/* Signals */}
        <div className="flex-1">
          <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-3">Risk Signals</p>
          <div className="space-y-2">
            {signals.length === 0 && (
              <p className="text-gray-600 text-xs">No risk signals detected ✓</p>
            )}
            {signals.map((signal, i) => (
              <div key={i} className="flex items-center gap-2 text-xs animate-fade-in-up"
                style={{ animationDelay: `${i * 100 + 500}ms`, animationFillMode: 'forwards' }}>
                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: riskColors[signal.risk] || '#6b7280', boxShadow: `0 0 4px ${riskColors[signal.risk] || '#6b7280'}` }} />
                <span className="text-gray-300 flex-1">{signal.label}</span>
                <span className="font-semibold capitalize text-[10px]" style={{ color: riskColors[signal.risk] }}>{signal.risk}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Score Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-[10px] text-gray-600 mb-1.5">
          <span>Safe</span><span>Medium</span><span>High</span><span>Critical</span>
        </div>
        <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
          <div
            className="h-full rounded-full"
            style={{
              width: animated ? `${score}%` : '0%',
              background: `linear-gradient(90deg, #34d399, #fbbf24, #fb923c, #f87171)`,
              boxShadow: `0 0 10px ${c.color}`,
              transition: 'width 1.5s cubic-bezier(0.4,0,0.2,1)',
            }}
          />
        </div>
      </div>

      {/* Recommendation */}
      <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm"
        style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.color }}>
        <Info size={15} className="flex-shrink-0" />
        <span>{recommendation}</span>
      </div>
    </div>
  );
};

export default FraudAlert;
