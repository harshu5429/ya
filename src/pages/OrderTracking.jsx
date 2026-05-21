import { useState } from 'react';
import { Package, Truck, CheckCircle, Clock, AlertTriangle, ChevronDown, ChevronUp, Shield } from 'lucide-react';
import { MOCK_ORDERS } from '../services/api';
import AnimatedCounter from '../components/AnimatedCounter';

const STATUS_CONFIG = {
  Pending:    { color: '#fbbf24', step: 0, icon: Clock },
  Processing: { color: '#60a5fa', step: 1, icon: Package },
  Shipped:    { color: '#818cf8', step: 2, icon: Truck },
  Delivered:  { color: '#34d399', step: 3, icon: CheckCircle },
};
const TRACKING_STEPS = ['Order Placed', 'Processing', 'Shipped', 'Delivered'];

const OrderCard = ({ order, index }) => {
  const [expanded, setExpanded] = useState(false);
  const cfg = STATUS_CONFIG[order.status] || STATUS_CONFIG.Pending;
  const Icon = cfg.icon;

  return (
    <div
      className="card overflow-hidden animate-fade-in-up"
      style={{
        animationDelay: `${index * 80}ms`,
        animationFillMode: 'forwards',
        borderColor: `${cfg.color}20`,
      }}
    >
      {/* Header */}
      <div
        className="flex items-center gap-4 p-5 cursor-pointer group"
        onClick={() => setExpanded(!expanded)}
        style={{ transition: 'background 0.2s' }}
      >
        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
          style={{ background: `${cfg.color}15`, border: `1px solid ${cfg.color}30`, boxShadow: `0 0 15px ${cfg.color}20` }}>
          <Icon size={17} style={{ color: cfg.color }} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-white font-bold font-mono">{order.id}</span>
            {order.flagged && (
              <span className="badge-danger text-[10px]"><AlertTriangle size={9} /> Flagged</span>
            )}
          </div>
          <p className="text-gray-600 text-xs mt-0.5">{order.date} · {order.items} item(s)</p>
        </div>

        <div className="text-right flex-shrink-0">
          <p className="text-white font-black text-lg">${order.total.toFixed(2)}</p>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full"
            style={{ background: `${cfg.color}15`, color: cfg.color, border: `1px solid ${cfg.color}30` }}>
            {order.status}
          </span>
        </div>

        <div className="text-gray-600 transition-transform duration-300" style={{ transform: expanded ? 'rotate(180deg)' : '' }}>
          <ChevronDown size={16} />
        </div>
      </div>

      {/* Expanded */}
      {expanded && (
        <div className="animate-fade-in-up" style={{ animationFillMode: 'forwards', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="p-5">
            {/* Timeline */}
            <p className="text-gray-600 text-xs font-bold uppercase tracking-widest mb-5">Order Timeline</p>
            <div className="relative flex items-start gap-0 mb-6">
              {/* Background connector line */}
              <div className="absolute top-4 left-4 right-4 h-0.5" style={{ background: 'rgba(255,255,255,0.06)' }} />
              {/* Filled connector */}
              <div className="absolute top-4 left-4 h-0.5 transition-all duration-1000"
                style={{
                  width: `${(cfg.step / (TRACKING_STEPS.length - 1)) * 100}%`,
                  background: `linear-gradient(90deg, ${cfg.color}, ${cfg.color}80)`,
                  boxShadow: `0 0 8px ${cfg.color}60`,
                }} />

              {TRACKING_STEPS.map((label, i) => {
                const done = i <= cfg.step;
                const current = i === cfg.step;
                return (
                  <div key={label} className="flex-1 flex flex-col items-center z-10">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-500"
                      style={done ? {
                        background: current ? `${cfg.color}` : `${cfg.color}30`,
                        color: current ? '#fff' : cfg.color,
                        border: `2px solid ${cfg.color}`,
                        boxShadow: current ? `0 0 15px ${cfg.color}60` : 'none',
                      } : { background: 'rgba(255,255,255,0.04)', color: '#4b5563', border: '2px solid rgba(255,255,255,0.08)' }}
                    >
                      {done ? <CheckCircle size={13} /> : i + 1}
                    </div>
                    <p className="text-[10px] mt-2 text-center font-medium transition-colors"
                      style={{ color: done ? cfg.color : '#4b5563' }}>{label}</p>
                  </div>
                );
              })}
            </div>

            {/* Fraud score */}
            <div className="p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Shield size={14} className="text-indigo-400" />
                  <span className="text-gray-400 text-xs font-semibold">AI Fraud Score</span>
                </div>
                <span className="text-xs font-bold"
                  style={{ color: order.fraudScore < 30 ? '#34d399' : order.fraudScore < 60 ? '#fbbf24' : '#f87171' }}>
                  {order.fraudScore}/100 — {order.fraudScore < 30 ? 'Low Risk' : order.fraudScore < 60 ? 'Medium Risk' : 'High Risk'}
                </span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                <div className="h-full rounded-full transition-all duration-1000"
                  style={{
                    width: `${order.fraudScore}%`,
                    background: order.fraudScore < 30 ? '#34d399' : order.fraudScore < 60 ? '#fbbf24' : '#f87171',
                    boxShadow: `0 0 8px ${order.fraudScore < 30 ? '#34d399' : order.fraudScore < 60 ? '#fbbf24' : '#f87171'}50`,
                  }} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const OrderTracking = () => {
  const [filter, setFilter] = useState('All');
  const filters = ['All', 'Pending', 'Processing', 'Shipped', 'Delivered'];
  const filtered = filter === 'All' ? MOCK_ORDERS : MOCK_ORDERS.filter(o => o.status === filter);

  const stats = [
    { label: 'Total', value: MOCK_ORDERS.length, color: '#818cf8' },
    { label: 'Active', value: MOCK_ORDERS.filter(o => ['Pending','Processing','Shipped'].includes(o.status)).length, color: '#60a5fa' },
    { label: 'Delivered', value: MOCK_ORDERS.filter(o => o.status === 'Delivered').length, color: '#34d399' },
    { label: 'Flagged', value: MOCK_ORDERS.filter(o => o.flagged).length, color: '#f87171' },
  ];

  return (
    <div className="page-wrapper page-enter">
      <div className="mb-8 animate-fade-in-up" style={{ animationFillMode: 'forwards' }}>
        <p className="text-indigo-400 text-xs font-bold uppercase tracking-widest mb-1">Order Management</p>
        <h1 className="text-3xl font-black text-white">
          My <span className="gradient-text">Orders</span>
        </h1>
        <p className="text-gray-600 text-sm mt-1">Track your orders and AI fraud scores</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-7 stagger-container">
        {stats.map(({ label, value, color }) => (
          <div key={label} className="card p-4 text-center animate-fade-in-up"
            style={{ animationFillMode: 'forwards', borderColor: `${color}20` }}>
            <p className="font-black text-3xl" style={{ color }}>
              <AnimatedCounter target={value} />
            </p>
            <p className="text-gray-600 text-xs mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1 mb-5">
        {filters.map(f => (
          <button key={f}
            onClick={() => setFilter(f)}
            className="flex-shrink-0 px-4 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-1.5"
            style={filter === f ? { background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: 'white', boxShadow: '0 4px 15px rgba(99,102,241,0.35)' }
              : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', color: '#6b7280' }}>
            {f}
            <span className="text-xs opacity-60">
              {f === 'All' ? MOCK_ORDERS.length : MOCK_ORDERS.filter(o => o.status === f).length}
            </span>
          </button>
        ))}
      </div>

      {/* Orders */}
      {filtered.length === 0 ? (
        <div className="card p-12 text-center animate-fade-in">
          <Package size={32} className="text-gray-700 mx-auto mb-3" />
          <p className="text-gray-500">No orders with this status.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((order, i) => <OrderCard key={order.id} order={order} index={i} />)}
        </div>
      )}
    </div>
  );
};

export default OrderTracking;
