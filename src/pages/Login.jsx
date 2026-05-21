import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Eye, EyeOff, Mail, Lock, Zap, ArrowRight, Shield } from 'lucide-react';
import { loginSuccess } from '../store/authSlice';
import ParticleBackground from '../components/ParticleBackground';
import FraudGuardLogo from '../components/FraudGuardLogo';
import toast from 'react-hot-toast';

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [focusedField, setFocusedField] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { setError('Please fill in all fields'); return; }
    setLoading(true); setError('');
    await new Promise(r => setTimeout(r, 1000));
    const isAdmin = form.email === 'admin@nexashop.com';
    const mockUser = { id: 1, name: isAdmin ? 'Admin User' : 'Demo Customer', email: form.email, role: isAdmin ? 'admin' : 'user' };
    dispatch(loginSuccess({ token: `mock-jwt-${Date.now()}`, user: mockUser }));
    toast.success('Welcome back! 👋', { style: { background: 'rgba(15,12,35,0.95)', color: '#fff', border: '1px solid rgba(99,102,241,0.3)', borderRadius: '12px' } });
    navigate(isAdmin ? '/admin' : '/');
    setLoading(false);
  };

  const loginAs = (role) => {
    const creds = { admin: { email: 'admin@nexashop.com', password: 'demo1234' }, user: { email: 'user@nexashop.com', password: 'demo1234' } };
    setForm(creds[role]);
  };

  const inputStyle = (field) => ({
    background: focusedField === field ? 'rgba(251,191,36,0.08)' : 'rgba(255,255,255,0.04)',
    border: `1px solid ${focusedField === field ? 'rgba(251,191,36,0.5)' : 'rgba(255,255,255,0.08)'}`,
    boxShadow: focusedField === field ? '0 0 0 3px rgba(251,191,36,0.12), 0 0 20px rgba(251,191,36,0.1)' : 'none',
    transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
  });

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <ParticleBackground count={10} />

      {/* Animated background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-48 -left-48 w-96 h-96 opacity-20 animate-float"
          style={{ background: 'radial-gradient(circle, #f59e0b, transparent 70%)', filter: 'blur(60px)' }} />
        <div className="absolute -bottom-48 -right-48 w-96 h-96 opacity-15 animate-float"
          style={{ background: 'radial-gradient(circle, #10b981, transparent 70%)', filter: 'blur(60px)', animationDelay: '3s' }} />
        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.025]"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)', backgroundSize: '50px 50px' }} />
      </div>

      <div className="w-full max-w-md relative">
        {/* Logo */}
        <div className="text-center mb-8 animate-fade-in-up flex flex-col items-center" style={{ animationFillMode: 'forwards' }}>
          <div className="mb-6 animate-float relative">
            <FraudGuardLogo size={64} variant="dark" animate={true} />
          </div>
          <h1 className="text-3xl font-black text-white mb-1">Welcome back</h1>
          <p className="text-stone-400">Sign in to your NexaShop account</p>
        </div>

        {/* Demo cards */}
        <div className="glass p-4 mb-5 animate-fade-in-up delay-100" style={{ animationFillMode: 'forwards' }}>
          <p className="text-gray-600 text-xs font-bold uppercase tracking-widest mb-3">⚡ Quick Demo Access</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { role: 'admin', label: 'Admin Demo', icon: Shield, color: '#fbbf24', bg: 'rgba(251,191,36,0.12)', border: 'rgba(251,191,36,0.25)' },
              { role: 'user', label: 'Customer Demo', icon: Zap, color: '#10b981', bg: 'rgba(16,185,129,0.12)', border: 'rgba(16,185,129,0.25)' },
            ].map(({ role, label, icon: Icon, color, bg, border }) => (
              <button
                key={role}
                onClick={() => loginAs(role)}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 hover:scale-105"
                style={{ background: bg, border: `1px solid ${border}`, color }}
              >
                <Icon size={13} /> {label}
              </button>
            ))}
          </div>
        </div>

        {/* Form card */}
        <div
          className="card p-8 animate-fade-in-up delay-200"
          style={{ animationFillMode: 'forwards' }}
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="alert-fraud animate-bounce-in">
                <span>{error}</span>
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">Email</label>
              <div className="relative">
                <Mail size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" style={{ transition: 'color 0.2s', color: focusedField === 'email' ? '#fbbf24' : undefined }} />
                <input
                  type="email"
                  className="w-full rounded-xl px-4 py-3 pl-11 text-gray-100 placeholder-gray-700 outline-none"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField('')}
                  style={inputStyle('email')}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Password</label>
                <button type="button" className="text-amber-400 hover:text-amber-300 text-xs transition-colors">Forgot?</button>
              </div>
              <div className="relative">
                <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ transition: 'color 0.2s', color: focusedField === 'password' ? '#fbbf24' : '#4b5563' }} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="w-full rounded-xl px-4 py-3 pl-11 pr-11 text-gray-100 placeholder-gray-700 outline-none"
                  placeholder="Your password"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField('')}
                  style={inputStyle('password')}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-300 transition-colors">
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-neon w-full flex items-center justify-center gap-2 btn-ripple mt-2"
            >
              {loading ? (
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <><span>Sign In</span><ArrowRight size={16} /></>
              )}
            </button>
          </form>

          <p className="text-center text-gray-600 text-sm mt-6">
            New to NexaShop?{' '}
            <Link to="/register" className="text-amber-400 hover:text-amber-300 font-semibold transition-colors">Create account</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
