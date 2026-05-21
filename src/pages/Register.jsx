import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Eye, EyeOff, Mail, Lock, User, Zap, ArrowRight, Shield } from 'lucide-react';
import { loginSuccess } from '../store/authSlice';
import ParticleBackground from '../components/ParticleBackground';
import FraudGuardLogo from '../components/FraudGuardLogo';
import toast from 'react-hot-toast';

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', role: 'user' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState('');

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Valid email required';
    if (form.password.length < 6) e.password = 'Min. 6 characters';
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    const mockUser = { id: Date.now(), name: form.name, email: form.email, role: form.role };
    dispatch(loginSuccess({ token: `mock-jwt-${Date.now()}`, user: mockUser }));
    toast.success(`Welcome, ${form.name}! 🎉`, { style: { background: 'rgba(15,12,35,0.95)', color: '#fff', border: '1px solid rgba(99,102,241,0.3)', borderRadius: '12px' } });
    navigate('/');
    setLoading(false);
  };

  const inputStyle = (field) => ({
    background: focusedField === field ? 'rgba(251,191,36,0.08)' : 'rgba(255,255,255,0.04)',
    border: `1px solid ${errors[field] ? 'rgba(239,68,68,0.5)' : focusedField === field ? 'rgba(251,191,36,0.5)' : 'rgba(255,255,255,0.08)'}`,
    boxShadow: focusedField === field ? `0 0 0 3px ${errors[field] ? 'rgba(239,68,68,0.1)' : 'rgba(251,191,36,0.12)'}` : 'none',
    transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
  });

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <ParticleBackground count={12} />

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-48 -right-48 w-96 h-96 opacity-15 animate-float-slow"
          style={{ background: 'radial-gradient(circle, #f59e0b, transparent 70%)', filter: 'blur(60px)' }} />
        <div className="absolute -bottom-48 -left-48 w-96 h-96 opacity-12 animate-float"
          style={{ background: 'radial-gradient(circle, #10b981, transparent 70%)', filter: 'blur(60px)', animationDelay: '4s' }} />
        <div className="absolute inset-0 opacity-[0.025]"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)', backgroundSize: '50px 50px' }} />
      </div>

      <div className="w-full max-w-md relative">
        {/* Logo */}
        <div className="text-center mb-8 animate-fade-in-up flex flex-col items-center" style={{ animationFillMode: 'forwards' }}>
          <div className="mb-6 animate-float relative">
            <FraudGuardLogo size={64} variant="dark" animate={true} />
          </div>
          <h1 className="text-3xl font-black text-white mb-1">Create account</h1>
          <p className="text-stone-400">Join the AI-powered shopping revolution</p>
        </div>

        <div className="card p-8 animate-fade-in-up delay-100" style={{ animationFillMode: 'forwards' }}>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            {[
              { field: 'name', label: 'Full Name', type: 'text', icon: User, placeholder: 'John Doe' },
              { field: 'email', label: 'Email Address', type: 'email', icon: Mail, placeholder: 'john@example.com' },
            ].map(({ field, label, type, icon: Icon, placeholder }) => (
              <div key={field} className="animate-fade-in-up" style={{ animationFillMode: 'forwards', animationDelay: `${(['name','email'].indexOf(field)+2)*100}ms` }}>
                <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">{label}</label>
                <div className="relative">
                  <Icon size={14} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: focusedField === field ? '#fbbf24' : '#4b5563', transition: 'color 0.2s' }} />
                  <input
                    type={type}
                    className="w-full rounded-xl px-4 py-3 pl-11 text-gray-100 placeholder-gray-700 outline-none"
                    placeholder={placeholder}
                    value={form[field]}
                    onChange={e => setForm({ ...form, [field]: e.target.value })}
                    onFocus={() => setFocusedField(field)}
                    onBlur={() => setFocusedField('')}
                    style={inputStyle(field)}
                  />
                </div>
                {errors[field] && <p className="text-red-400 text-xs mt-1 animate-fade-in">{errors[field]}</p>}
              </div>
            ))}

            {/* Password */}
            <div className="animate-fade-in-up delay-300" style={{ animationFillMode: 'forwards' }}>
              <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">Password</label>
              <div className="relative">
                <Lock size={14} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: focusedField === 'password' ? '#fbbf24' : '#4b5563', transition: 'color 0.2s' }} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="w-full rounded-xl px-4 py-3 pl-11 pr-11 text-gray-100 placeholder-gray-700 outline-none"
                  placeholder="Min. 6 characters"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField('')}
                  style={inputStyle('password')}
                />
                <button type="button" onClick={() => setShowPassword(s => !s)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-300 transition-colors">
                  {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
              {errors.password && <p className="text-red-400 text-xs mt-1 animate-fade-in">{errors.password}</p>}
            </div>

            {/* Confirm Password */}
            <div className="animate-fade-in-up delay-400" style={{ animationFillMode: 'forwards' }}>
              <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">Confirm Password</label>
              <div className="relative">
                <Lock size={14} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: focusedField === 'confirm' ? '#fbbf24' : '#4b5563', transition: 'color 0.2s' }} />
                <input
                  type="password"
                  className="w-full rounded-xl px-4 py-3 pl-11 text-gray-100 placeholder-gray-700 outline-none"
                  placeholder="Repeat password"
                  value={form.confirmPassword}
                  onChange={e => setForm({ ...form, confirmPassword: e.target.value })}
                  onFocus={() => setFocusedField('confirm')}
                  onBlur={() => setFocusedField('')}
                  style={inputStyle('confirm')}
                />
              </div>
              {errors.confirmPassword && <p className="text-red-400 text-xs mt-1 animate-fade-in">{errors.confirmPassword}</p>}
            </div>

            {/* Role */}
            <div className="animate-fade-in-up delay-500" style={{ animationFillMode: 'forwards' }}>
              <label className="block text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2">Account Type</label>
              <div className="grid grid-cols-2 gap-2">
                {[{ v: 'user', l: 'Customer', icon: User }, { v: 'admin', l: 'Admin', icon: Shield }].map(({ v, l, icon: Icon }) => (
                  <button key={v} type="button" onClick={() => setForm({ ...form, role: v })}
                    className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all duration-300"
                    style={form.role === v ? {
                      background: 'linear-gradient(135deg, #f59e0b, #fbbf24)',
                      color: '#0c0a08',
                      boxShadow: '0 4px 15px rgba(251,191,36,0.35)',
                      border: '1px solid transparent',
                    } : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#6b7280' }}>
                    <Icon size={14} /> {l}
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="btn-neon w-full flex items-center justify-center gap-2 animate-fade-in-up delay-600 btn-ripple"
              style={{ animationFillMode: 'forwards' }}>
              {loading
                ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : <><span>Create Account</span><ArrowRight size={16} /></>
              }
            </button>
          </form>

          <p className="text-center text-gray-600 text-sm mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-amber-400 hover:text-amber-300 font-semibold transition-colors">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
