import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  ShoppingCart, LogIn, LogOut, LayoutDashboard,
  Package, User, Menu, X, Heart, HelpCircle
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { logout, selectUser, selectIsAuthenticated, selectIsAdmin } from '../store/authSlice';
import { selectCartCount } from '../store/cartSlice';
import { selectWishlistItems } from '../store/wishlistSlice';
import toast from 'react-hot-toast';
import FraudGuardLogo from './FraudGuardLogo';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectUser);
  const isAdmin = useSelector(selectIsAdmin);
  const cartCount = useSelector(selectCartCount);
  const wishlistCount = useSelector(selectWishlistItems).length;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logged out successfully');
    navigate('/');
  };

  const navLinks = [
    { to: '/', label: 'Shop', icon: Package },
    ...(!isAdmin ? [{ to: '/support', label: 'Support', icon: HelpCircle }] : []),
    ...(isAuthenticated && !isAdmin ? [{ to: '/orders', label: 'My Orders', icon: Package }] : []),
    ...(isAdmin ? [{ to: '/admin', label: 'Dashboard', icon: LayoutDashboard }] : []),
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'shadow-2xl shadow-black/60'
            : 'bg-transparent'
        }`}
        style={{
          background: scrolled ? 'rgba(12,10,8,0.92)' : 'rgba(12,10,8,0.6)',
          backdropFilter: 'blur(24px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        {/* Gold glow line */}
        <div className="nav-glow-line" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <FraudGuardLogo size={36} variant="dark" animate={true} />
              <div className="flex flex-col leading-none">
                <span
                  className="font-black text-lg tracking-tight"
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    background: 'linear-gradient(135deg, #fff 0%, #b3e0ff 50%, #00e5ff 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  NexaShop
                </span>
                <span className="text-[10px] font-bold tracking-widest uppercase" style={{ color: '#00bcd4' }}>AI Secured</span>
              </div>
            </Link>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(({ to, label, icon: Icon }) => (
                <Link
                  key={to}
                  to={to}
                  className={`relative flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 overflow-hidden group ${
                    isActive(to) ? 'text-white' : 'text-stone-400 hover:text-white'
                  }`}
                  style={isActive(to) ? {
                    background: 'rgba(251,191,36,0.1)',
                    border: '1px solid rgba(251,191,36,0.25)',
                    boxShadow: '0 0 15px rgba(251,191,36,0.15)',
                  } : { border: '1px solid transparent' }}
                >
                  <span className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: 'rgba(255,255,255,0.05)' }} />
                  <Icon size={14} className="relative z-10" style={isActive(to) ? { color: '#fbbf24' } : {}} />
                  <span className="relative z-10">{label}</span>
                  {isActive(to) && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                      style={{ background: '#fbbf24', boxShadow: '0 0 6px #fbbf24' }} />
                  )}
                </Link>
              ))}
            </div>

            {/* Right side */}
            <div className="flex items-center gap-2">
              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="relative flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-300 hover:scale-110 group"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <Heart size={16} className={`transition-colors ${wishlistCount > 0 ? 'fill-rose-400 text-rose-400' : 'text-stone-400 group-hover:text-rose-400'}`}
                  style={wishlistCount > 0 ? { color: '#fb7185', fill: '#fb7185' } : {}} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-bounce-in"
                    style={{ background: 'linear-gradient(135deg, #f43f5e, #fb7185)', boxShadow: '0 0 8px rgba(244,63,94,0.6)' }}>
                    {wishlistCount > 9 ? '9+' : wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className="relative flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-300 hover:scale-110 group"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <ShoppingCart size={16} className="text-stone-400 transition-colors" style={{}} />
                <style>{`.cart-icon:hover { color: #fbbf24; }`}</style>
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 text-[10px] font-bold rounded-full flex items-center justify-center animate-bounce-in"
                    style={{ background: 'linear-gradient(135deg, #f59e0b, #fbbf24)', color: '#0c0a08', boxShadow: '0 0 8px rgba(251,191,36,0.6)' }}>
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
              </Link>

              {/* Auth — desktop */}
              {isAuthenticated ? (
                <div className="hidden md:flex items-center gap-2">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                    <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold"
                      style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)', color: '#0c0a08' }}>
                      {user?.name?.charAt(0)?.toUpperCase()}
                    </div>
                    <span className="text-stone-300 text-sm font-medium">{user?.name?.split(' ')[0]}</span>
                    {isAdmin && <span className="badge-gold text-[10px]">Admin</span>}
                  </div>
                  <button onClick={handleLogout} className="btn-ghost flex items-center gap-1.5 text-sm hover:text-red-400">
                    <LogOut size={14} /> Logout
                  </button>
                </div>
              ) : (
                <div className="hidden md:flex items-center gap-2">
                  <Link to="/login" className="btn-ghost flex items-center gap-1.5 text-sm">
                    <LogIn size={14} /> Login
                  </Link>
                  <Link to="/register" className="btn-primary flex items-center gap-1.5 py-2 px-4 text-sm btn-ripple">
                    <User size={13} /><span>Register</span>
                  </Link>
                </div>
              )}

              {/* Mobile toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-300"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                {mobileOpen
                  ? <X size={17} className="text-stone-300" />
                  : <Menu size={17} className="text-stone-300" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden animate-fade-in-down"
            style={{ background: 'rgba(10,8,6,0.98)', borderTop: '1px solid rgba(255,255,255,0.06)', backdropFilter: 'blur(30px)' }}>
            <div className="px-4 py-5 space-y-2">
              {navLinks.map(({ to, label, icon: Icon }) => (
                <Link key={to} to={to}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive(to) ? 'text-amber-400' : 'text-stone-400 hover:text-white hover:bg-white/5'
                  }`}
                  style={isActive(to) ? { background: 'rgba(251,191,36,0.08)', border: '1px solid rgba(251,191,36,0.2)' } : {}}>
                  <Icon size={16} />{label}
                </Link>
              ))}
              <div className="pt-3 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                {isAuthenticated ? (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 px-4 py-2 text-stone-300 text-sm">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                        style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)', color: '#0c0a08' }}>
                        {user?.name?.charAt(0)?.toUpperCase()}
                      </div>
                      {user?.name}
                      {isAdmin && <span className="badge-gold text-[10px]">Admin</span>}
                    </div>
                    <button onClick={handleLogout}
                      className="flex items-center gap-2 w-full px-4 py-3 text-red-400 hover:bg-red-900/20 rounded-xl text-sm transition-all">
                      <LogOut size={15} /> Logout
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Link to="/login" className="flex-1 btn-secondary py-2 text-sm text-center">Login</Link>
                    <Link to="/register" className="flex-1 btn-primary py-2 text-sm text-center">Register</Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Ambient background blobs */}
      <div className="bg-blob bg-blob-1" />
      <div className="bg-blob bg-blob-2" />
      <div className="bg-blob bg-blob-3" />
    </>
  );
};

export default Navbar;
