import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectTickets, resolveTicket, replyTicket } from '../store/supportSlice';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';
import {
  DollarSign, ShoppingBag, Users, Shield, AlertTriangle,
  TrendingUp, TrendingDown, Eye, Ban, CheckCircle, Search,
  BarChart2, Package, Star, Zap, MessageCircle, X
} from 'lucide-react';
import { MOCK_SALES_DATA, MOCK_ORDERS, MOCK_REVIEWS } from '../services/api';
import AnimatedCounter from '../components/AnimatedCounter';

const CHART_COLORS = ['#6366f1', '#34d399', '#fbbf24', '#f87171'];

const MOCK_USERS = [
  { id: 1, name: 'Sarah Mitchell', email: 'sarah@example.com', role: 'user', orders: 12, status: 'Active', joined: '2026-01-15' },
  { id: 2, name: 'James Rodriguez', email: 'james@example.com', role: 'user', orders: 7, status: 'Active', joined: '2026-02-03' },
  { id: 3, name: 'XFakeUser99', email: 'tempxyz@gmail.com', role: 'user', orders: 3, status: 'Suspicious', joined: '2026-04-28' },
  { id: 4, name: 'Emily Chen', email: 'emily@example.com', role: 'user', orders: 21, status: 'Active', joined: '2026-01-08' },
  { id: 5, name: 'Test Account', email: 'test123@temp.com', role: 'user', orders: 1, status: 'Flagged', joined: '2026-05-01' },
  { id: 6, name: 'Michael Park', email: 'michael@example.com', role: 'admin', orders: 0, status: 'Active', joined: '2025-12-01' },
];

const StatCard = ({ icon: Icon, label, value, change, color, gradient, sub, target, prefix = '', suffix = '' }) => (
  <div
    className="card p-6 flex items-start gap-4 animate-fade-in-up"
    style={{ animationFillMode: 'forwards', borderColor: `${color}20` }}
  >
    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
      style={{ background: gradient || `${color}15`, boxShadow: `0 0 20px ${color}20` }}>
      <Icon size={20} style={{ color }} />
    </div>
    <div className="flex-1">
      <p className="text-gray-500 text-xs font-medium mb-1">{label}</p>
      <p className="font-black text-2xl text-white">
        {target !== undefined
          ? <AnimatedCounter target={target} prefix={prefix} suffix={suffix} decimals={0} />
          : value
        }
      </p>
      {change !== undefined && (
        <div className={`flex items-center gap-1 mt-1 text-xs ${change >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
          {change >= 0 ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
          {Math.abs(change)}% vs last month
        </div>
      )}
      {sub && <p className="text-gray-700 text-xs mt-0.5">{sub}</p>}
    </div>
  </div>
);

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="px-4 py-3 rounded-xl text-xs shadow-2xl"
      style={{ background: 'rgba(10,8,28,0.95)', border: '1px solid rgba(99,102,241,0.3)', backdropFilter: 'blur(20px)' }}>
      <p className="text-gray-400 mb-2 font-semibold">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }} className="font-bold">
          {p.name}: {typeof p.value === 'number' && p.name === 'revenue' ? `$${p.value.toLocaleString()}` : p.value}
        </p>
      ))}
    </div>
  );
};

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [userSearch, setUserSearch] = useState('');
  const [period, setPeriod] = useState('year');
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [replyText, setReplyText] = useState('');
  const tickets = useSelector(selectTickets);
  const dispatch = useDispatch();

  const chartData = period === 'year' ? MOCK_SALES_DATA : period === 'q' ? MOCK_SALES_DATA.slice(9) : MOCK_SALES_DATA.slice(11);
  const totalRevenue = MOCK_SALES_DATA.reduce((s, d) => s + d.revenue, 0);
  const totalOrders = MOCK_SALES_DATA.reduce((s, d) => s + d.orders, 0);
  const totalFraud = MOCK_SALES_DATA.reduce((s, d) => s + d.fraud, 0);
  const flaggedOrders = MOCK_ORDERS.filter(o => o.flagged);
  const fakeReviews = MOCK_REVIEWS.filter(r => !r.isGenuine);
  const categoryData = [
    { name: 'Electronics', value: 65 }, { name: 'Furniture', value: 15 },
    { name: 'Fashion', value: 12 }, { name: 'Sports', value: 8 },
  ];
  const filteredUsers = MOCK_USERS.filter(u =>
    u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
    u.email.toLowerCase().includes(userSearch.toLowerCase())
  );

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart2 },
    { id: 'fraud', label: 'Fraud Alerts', icon: Shield },
    { id: 'orders', label: 'Orders', icon: Package },
    { id: 'reviews', label: 'Reviews', icon: Star },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'support', label: 'Tickets', icon: MessageCircle },
  ];

  return (
    <div className="page-wrapper page-enter">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4 animate-fade-in-up" style={{ animationFillMode: 'forwards' }}>
        <div>
          <p className="text-indigo-400 text-xs font-bold uppercase tracking-widest mb-1">Admin Panel</p>
          <h1 className="text-3xl font-black text-white">
            Analytics <span className="gradient-text">Dashboard</span>
          </h1>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl animate-glow-pulse"
          style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.25)', boxShadow: '0 0 20px rgba(16,185,129,0.15)' }}>
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-ping-slow" />
          <Zap size={14} className="text-emerald-400" />
          <span className="text-emerald-400 text-sm font-semibold">AI Engine Active</span>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-7 stagger-container">
        <StatCard icon={DollarSign} label="Total Revenue" target={Math.round(totalRevenue/1000)} prefix="$" suffix="K" change={18.5} color="#818cf8" />
        <StatCard icon={ShoppingBag} label="Total Orders" target={totalOrders} change={12.3} color="#22d3ee" />
        <StatCard icon={Users} label="Total Users" target={1284} change={8.7} color="#a78bfa" />
        <StatCard icon={Shield} label="Fraud Prevented" target={Math.round(totalFraud * 450 / 1000)} prefix="$" suffix="K" sub={`${totalFraud} cases blocked`} color="#f87171" />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto scrollbar-hide pb-1 mb-6 p-1 rounded-2xl"
        style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 flex-shrink-0 relative overflow-hidden"
            style={activeTab === id ? {
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              color: 'white',
              boxShadow: '0 4px 20px rgba(99,102,241,0.4)',
            } : { color: '#6b7280' }}
          >
            <Icon size={14} />
            {label}
          </button>
        ))}
      </div>

      {/* ── Overview ── */}
      {activeTab === 'overview' && (
        <div className="space-y-5 page-enter">
          <div className="flex items-center justify-between">
            <h2 className="text-white font-bold text-lg">Revenue Overview</h2>
            <div className="flex gap-1">
              {[['month','1M'],['q','3M'],['year','1Y']].map(([val,lbl]) => (
                <button key={val} onClick={() => setPeriod(val)}
                  className="px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-200"
                  style={period === val ? { background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: 'white' } : { color: '#6b7280', background: 'transparent' }}>
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="card p-5">
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="month" stroke="transparent" tick={{ fill: '#4b5563', fontSize: 11 }} />
                <YAxis stroke="transparent" tick={{ fill: '#4b5563', fontSize: 11 }} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2.5} fill="url(#revGrad)" dot={false} activeDot={{ r: 5, fill: '#818cf8', stroke: '#6366f1', strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="card p-5">
              <h3 className="text-gray-400 text-sm font-semibold mb-4">Orders vs Fraud Cases</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={chartData} barGap={2}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="month" stroke="transparent" tick={{ fill: '#4b5563', fontSize: 11 }} />
                  <YAxis stroke="transparent" tick={{ fill: '#4b5563', fontSize: 11 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="orders" fill="#6366f1" radius={[4,4,0,0]} />
                  <Bar dataKey="fraud" fill="#f87171" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="card p-5">
              <h3 className="text-gray-400 text-sm font-semibold mb-4">Sales by Category</h3>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={categoryData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={4} dataKey="value">
                    {categoryData.map((_, i) => <Cell key={i} fill={CHART_COLORS[i]} />)}
                  </Pie>
                  <Legend formatter={(v) => <span style={{ color: '#6b7280', fontSize: 12 }}>{v}</span>} />
                  <Tooltip contentStyle={{ background: 'rgba(10,8,28,0.95)', border: '1px solid rgba(99,102,241,0.3)', borderRadius: 12 }} formatter={v => `${v}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* ── Fraud ── */}
      {activeTab === 'fraud' && (
        <div className="space-y-5 page-enter">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 stagger-container">
            <StatCard icon={AlertTriangle} label="Flagged Orders" target={flaggedOrders.length} color="#f87171" />
            <StatCard icon={Shield} label="Blocked This Month" target={21} color="#fb923c" />
            <StatCard icon={TrendingUp} label="AI Accuracy" value="99.2%" color="#34d399" />
          </div>
          <div className="card overflow-hidden">
            <div className="px-5 py-4 flex items-center gap-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <AlertTriangle size={16} className="text-red-400" />
              <h3 className="text-white font-bold">Flagged Orders</h3>
              <span className="badge-danger ml-auto">{flaggedOrders.length} active</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>{['Order ID','Date','Amount','Risk Score','Risk Level','Action'].map(h => <th key={h} className="table-header first:pl-5 last:pr-5">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {flaggedOrders.map((o, i) => (
                    <tr key={o.id} className="transition-colors duration-200 hover:bg-white/2 animate-fade-in-up"
                      style={{ animationDelay: `${i * 80}ms`, animationFillMode: 'forwards' }}>
                      <td className="table-cell pl-5 font-mono" style={{ color: '#818cf8' }}>{o.id}</td>
                      <td className="table-cell">{o.date}</td>
                      <td className="table-cell font-bold text-white">${o.total.toFixed(2)}</td>
                      <td className="table-cell">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                            <div className="h-full rounded-full"
                              style={{ width: `${o.fraudScore}%`, background: o.fraudScore >= 80 ? '#f87171' : '#fb923c', boxShadow: `0 0 6px ${o.fraudScore >= 80 ? '#f87171' : '#fb923c'}` }} />
                          </div>
                          <span className="text-xs font-bold" style={{ color: o.fraudScore >= 80 ? '#f87171' : '#fb923c' }}>{o.fraudScore}</span>
                        </div>
                      </td>
                      <td className="table-cell"><span className={o.fraudScore >= 80 ? 'badge-danger' : 'badge-warning'}>{o.fraudScore >= 80 ? 'Critical' : 'High'}</span></td>
                      <td className="table-cell pr-5">
                        <div className="flex gap-1.5">
                          <button className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all duration-200 hover:scale-105"
                            style={{ background: 'rgba(239,68,68,0.12)', color: '#f87171', border: '1px solid rgba(239,68,68,0.2)' }}>
                            <Ban size={10} /> Block
                          </button>
                          <button className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all duration-200 hover:scale-105"
                            style={{ background: 'rgba(16,185,129,0.12)', color: '#34d399', border: '1px solid rgba(16,185,129,0.2)' }}>
                            <CheckCircle size={10} /> Approve
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="card p-5">
            <h3 className="text-gray-400 text-sm font-semibold mb-4">Fraud Detection Trend</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={MOCK_SALES_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="month" stroke="transparent" tick={{ fill: '#4b5563', fontSize: 11 }} />
                <YAxis stroke="transparent" tick={{ fill: '#4b5563', fontSize: 11 }} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="fraud" stroke="#f87171" strokeWidth={2.5} dot={{ fill: '#f87171', r: 3, strokeWidth: 0 }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* ── Orders ── */}
      {activeTab === 'orders' && (
        <div className="card overflow-hidden page-enter">
          <div className="px-5 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <h3 className="text-white font-bold">All Orders</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr>{['Order ID','Date','Items','Total','Status','Fraud Score','Flagged'].map(h => <th key={h} className="table-header first:pl-5 last:pr-5">{h}</th>)}</tr></thead>
              <tbody>
                {MOCK_ORDERS.map((o, i) => {
                  const sc = { Delivered:'#34d399', Shipped:'#60a5fa', Processing:'#818cf8', Pending:'#fbbf24' };
                  const c = sc[o.status] || '#9ca3af';
                  return (
                    <tr key={o.id} className="hover:bg-white/2 transition-colors animate-fade-in-up"
                      style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'forwards' }}>
                      <td className="table-cell pl-5 font-mono font-semibold" style={{ color: '#818cf8' }}>{o.id}</td>
                      <td className="table-cell text-gray-500">{o.date}</td>
                      <td className="table-cell">{o.items}</td>
                      <td className="table-cell font-bold text-white">${o.total.toFixed(2)}</td>
                      <td className="table-cell">
                        <span className="badge text-xs px-2.5 py-1 rounded-full font-semibold"
                          style={{ background: `${c}18`, color: c, border: `1px solid ${c}30` }}>{o.status}</span>
                      </td>
                      <td className="table-cell">
                        <span className="font-bold text-sm" style={{ color: o.fraudScore < 30 ? '#34d399' : o.fraudScore < 60 ? '#fbbf24' : '#f87171' }}>
                          {o.fraudScore}
                        </span>
                      </td>
                      <td className="table-cell pr-5">
                        {o.flagged
                          ? <span className="badge-danger"><AlertTriangle size={10}/> Yes</span>
                          : <span className="badge-success"><CheckCircle size={10}/> No</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Reviews ── */}
      {activeTab === 'reviews' && (
        <div className="space-y-5 page-enter">
          <div className="grid grid-cols-3 gap-4 stagger-container">
            <StatCard icon={Star} label="Total Reviews" target={MOCK_REVIEWS.length} color="#fbbf24" />
            <StatCard icon={CheckCircle} label="Genuine" target={MOCK_REVIEWS.filter(r => r.isGenuine).length} color="#34d399" />
            <StatCard icon={AlertTriangle} label="Fake Detected" target={fakeReviews.length} color="#f87171" />
          </div>
          <div className="card overflow-hidden">
            <div className="px-5 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <h3 className="text-white font-bold">AI-Verified Reviews</h3>
            </div>
            <div style={{ borderTop: 'none' }}>
              {MOCK_REVIEWS.map((r, i) => (
                <div key={r.id} className="flex items-start gap-4 px-5 py-4 transition-colors hover:bg-white/2 animate-fade-in-up"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', animationDelay: `${i * 80}ms`, animationFillMode: 'forwards' }}>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-white"
                    style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>{r.avatar}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-gray-200 font-semibold text-sm">{r.user}</span>
                      <div className="flex">{[1,2,3,4,5].map(s => <span key={s} className={`text-xs ${s<=r.rating?'star-filled':'star-empty'}`}>★</span>)}</div>
                      {r.isGenuine
                        ? <span className="badge-success text-xs"><CheckCircle size={10}/> Genuine</span>
                        : <span className="badge-danger text-xs"><AlertTriangle size={10}/> Fake</span>}
                    </div>
                    <p className="text-gray-500 text-sm mt-1 line-clamp-1">{r.text}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="font-bold text-sm" style={{ color: r.aiScore >= 70 ? '#34d399' : r.aiScore >= 40 ? '#fbbf24' : '#f87171' }}>{r.aiScore}/100</p>
                    <p className="text-gray-700 text-xs">AI Score</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Users ── */}
      {activeTab === 'users' && (
        <div className="page-enter">
          <div className="relative mb-4">
            <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />
            <input className="input-field pl-11" placeholder="Search users..." value={userSearch} onChange={e => setUserSearch(e.target.value)} />
          </div>
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead><tr>{['User','Email','Role','Orders','Joined','Status','Action'].map(h => <th key={h} className="table-header first:pl-5 last:pr-5">{h}</th>)}</tr></thead>
                <tbody>
                  {filteredUsers.map((u, i) => (
                    <tr key={u.id} className="hover:bg-white/2 transition-colors animate-fade-in-up"
                      style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'forwards' }}>
                      <td className="table-cell pl-5">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0"
                            style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}>{u.name.charAt(0)}</div>
                          <span className="font-semibold text-gray-200">{u.name}</span>
                        </div>
                      </td>
                      <td className="table-cell text-gray-600">{u.email}</td>
                      <td className="table-cell"><span className={u.role === 'admin' ? 'badge-purple' : 'badge-info'}>{u.role}</span></td>
                      <td className="table-cell">{u.orders}</td>
                      <td className="table-cell text-gray-600">{u.joined}</td>
                      <td className="table-cell">
                        <span className={u.status === 'Active' ? 'badge-success' : u.status === 'Suspicious' ? 'badge-warning' : 'badge-danger'}>{u.status}</span>
                      </td>
                      <td className="table-cell pr-5">
                        <div className="flex gap-1">
                          <button className="p-1.5 rounded-lg transition-all hover:scale-110"
                            style={{ background: 'rgba(99,102,241,0.12)', color: '#818cf8' }}><Eye size={12} /></button>
                          {u.status !== 'Active' && (
                            <button className="p-1.5 rounded-lg transition-all hover:scale-110"
                              style={{ background: 'rgba(239,68,68,0.12)', color: '#f87171' }}><Ban size={12} /></button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── Support Tickets ── */}
      {activeTab === 'support' && (
        <div className="page-enter">
          <div className="card overflow-hidden">
            <div className="px-5 py-4 flex items-center justify-between" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <h3 className="text-white font-bold">User Complaints & Support</h3>
              <span className="badge-info">{tickets.filter(t => t.status === 'open').length} Open</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead><tr>{['Ticket ID','User','Email','Date','Status','Action'].map(h => <th key={h} className="table-header first:pl-5 last:pr-5">{h}</th>)}</tr></thead>
                <tbody>
                  {tickets.map((t, i) => (
                    <tr key={t.id} className="hover:bg-white/2 transition-colors animate-fade-in-up"
                      style={{ animationDelay: `${i * 60}ms`, animationFillMode: 'forwards' }}>
                      <td className="table-cell pl-5 font-mono font-semibold" style={{ color: '#fbbf24' }}>{t.id}</td>
                      <td className="table-cell text-gray-200">{t.name}</td>
                      <td className="table-cell text-gray-500">{t.email}</td>
                      <td className="table-cell text-gray-600">{new Date(t.date).toLocaleDateString()}</td>
                      <td className="table-cell">
                        <span className={t.status === 'open' ? 'badge-warning' : 'badge-success'}>{t.status.toUpperCase()}</span>
                      </td>
                      <td className="table-cell pr-5">
                        <button onClick={() => { setSelectedTicket(t); setReplyText(''); }} className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all duration-200 hover:scale-105"
                          style={{ background: 'rgba(251,191,36,0.12)', color: '#fbbf24', border: '1px solid rgba(251,191,36,0.2)' }}>
                          <Eye size={10} /> View Complaint
                        </button>
                      </td>
                    </tr>
                  ))}
                  {tickets.length === 0 && (
                    <tr><td colSpan="6" className="p-8 text-center text-gray-500">No support tickets found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Ticket Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 animate-fade-in" style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)' }}>
          <div className="max-w-md w-full rounded-2xl overflow-hidden shadow-2xl animate-fade-in-up"
            style={{ background: 'rgba(15,12,38,0.98)', border: '1px solid rgba(251,191,36,0.3)' }}>
            <div className="flex items-center justify-between p-5 border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <MessageCircle className="text-amber-400" size={20} />
                Complaint Details
              </h3>
              <button onClick={() => setSelectedTicket(null)} className="text-gray-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-1">User Information</p>
                <div className="flex items-center justify-between p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div>
                    <p className="text-white font-semibold text-sm">{selectedTicket.name}</p>
                    <p className="text-stone-400 text-xs">{selectedTicket.email}</p>
                  </div>
                  {selectedTicket.userId ? (
                    <span className="badge-info text-[10px]">Registered</span>
                  ) : (
                    <span className="badge-warning text-[10px]">Guest</span>
                  )}
                </div>
              </div>
              
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-1">Complaint / Message</p>
                <div className="p-4 rounded-xl text-stone-300 text-sm leading-relaxed" style={{ background: 'rgba(251,191,36,0.05)', border: '1px solid rgba(251,191,36,0.15)' }}>
                  {selectedTicket.message}
                </div>
              </div>

              {/* Admin Reply Section */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-1">Admin Reply</p>
                {selectedTicket.adminReply ? (
                  <div className="p-4 rounded-xl text-emerald-300 text-sm leading-relaxed" style={{ background: 'rgba(16,185,129,0.05)', border: '1px solid rgba(16,185,129,0.15)' }}>
                    {selectedTicket.adminReply}
                  </div>
                ) : selectedTicket.status === 'open' ? (
                  <div className="space-y-2">
                    <textarea 
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="Type your reply to the user..."
                      rows="3"
                      className="w-full rounded-xl px-4 py-3 text-stone-100 outline-none transition-colors resize-none text-sm"
                      style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)' }}
                      onFocus={e => e.target.style.borderColor = 'rgba(16,185,129,0.5)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                    />
                    <button 
                      onClick={() => { 
                        if(replyText.trim()) {
                          dispatch(replyTicket({ id: selectedTicket.id, reply: replyText }));
                          setSelectedTicket({ ...selectedTicket, adminReply: replyText, status: 'resolved' });
                          setReplyText('');
                        }
                      }}
                      disabled={!replyText.trim()}
                      className="w-full py-2 rounded-xl text-sm font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{ background: 'linear-gradient(135deg, #10b981, #059669)', color: 'white' }}
                    >
                      Send Reply & Resolve
                    </button>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl text-stone-500 text-sm italic" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                    Resolved without a formal reply.
                  </div>
                )}
              </div>
              
              <div className="pt-4 flex gap-3 border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                {selectedTicket.status === 'open' && (
                  <button 
                    onClick={() => { dispatch(resolveTicket(selectedTicket.id)); setSelectedTicket(null); setReplyText(''); }}
                    className="flex-1 py-2.5 rounded-xl text-sm font-bold transition-all flex justify-center items-center gap-2"
                    style={{ background: 'rgba(16,185,129,0.15)', color: '#34d399', border: '1px solid rgba(16,185,129,0.3)' }}
                  >
                    <CheckCircle size={16} /> Mark Resolved
                  </button>
                )}
                <button onClick={() => { setSelectedTicket(null); setReplyText(''); }} className="flex-1 py-2.5 rounded-xl text-sm font-bold text-stone-300 transition-all hover:bg-white/5" style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
