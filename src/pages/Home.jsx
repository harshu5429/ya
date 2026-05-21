import { useState, useMemo, useRef, useEffect } from 'react';
import { Search, SlidersHorizontal, X, ShieldCheck, Zap, ArrowRight, Clock, Sparkles } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import { MOCK_PRODUCTS } from '../services/api';
import ParticleBackground from '../components/ParticleBackground';
import AnimatedCounter from '../components/AnimatedCounter';

const CATEGORIES = ['All', 'Electronics', 'Furniture', 'Fashion', 'Sports'];
const SORT_OPTIONS = [
  { value: 'default', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low → High' },
  { value: 'price-desc', label: 'Price: High → Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'reviews', label: 'Most Reviewed' },
];

const MARQUEE_BRANDS = ['Apple', 'Sony', 'Samsung', 'Dell', 'Logitech', 'Bose', 'LG', 'Microsoft', 'Anker', 'Razer', 'Nike', 'Dyson'];

/* ── Animated Stat ── */
const HeroStat = ({ target, prefix, suffix, label, color, decimals, delay }) => (
  <div
    className="flex flex-col items-center px-5 py-4 rounded-2xl animate-fade-in-up"
    style={{
      animationDelay: `${delay}ms`,
      animationFillMode: 'forwards',
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(251,191,36,0.12)',
      backdropFilter: 'blur(20px)',
    }}
  >
    <p className="text-2xl font-black" style={{ color, fontFamily: "'Space Grotesk', sans-serif" }}>
      <AnimatedCounter target={target} prefix={prefix} suffix={suffix} decimals={decimals} />
    </p>
    <p className="text-xs mt-0.5 text-center" style={{ color: 'var(--text-muted)' }}>{label}</p>
  </div>
);

/* ── Recently Viewed Mini Card ── */
const RecentCard = ({ product, onQuickView }) => (
  <div
    className="flex-shrink-0 w-36 rounded-xl overflow-hidden cursor-pointer group transition-all duration-200 hover:scale-105"
    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
    onClick={() => onQuickView(product)}
  >
    <div className="aspect-square bg-gray-900 overflow-hidden">
      <img src={product.image} alt={product.name}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
    </div>
    <div className="p-2.5">
      <p className="text-gray-200 text-xs font-medium line-clamp-2 leading-tight">{product.name}</p>
      <p className="text-indigo-400 text-xs font-bold mt-1">${product.price.toFixed(2)}</p>
    </div>
  </div>
);

const Home = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('default');
  const [priceMax, setPriceMax] = useState(2000);
  const [showFilters, setShowFilters] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    try {
      const saved = localStorage.getItem('recentlyViewed');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });
  const heroRef = useRef(null);

  const trackView = (product) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.id !== product.id);
      const updated = [product, ...filtered].slice(0, 8);
      localStorage.setItem('recentlyViewed', JSON.stringify(updated));
      return updated;
    });
  };

  const handleQuickView = (product) => {
    setQuickViewProduct(product);
    trackView(product);
  };

  const filtered = useMemo(() => {
    let items = [...MOCK_PRODUCTS];
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }
    if (category !== 'All') items = items.filter(p => p.category === category);
    items = items.filter(p => p.price <= priceMax);
    switch (sort) {
      case 'price-asc':  items.sort((a, b) => a.price - b.price); break;
      case 'price-desc': items.sort((a, b) => b.price - a.price); break;
      case 'rating':     items.sort((a, b) => b.rating - a.rating); break;
      case 'reviews':    items.sort((a, b) => b.reviews - a.reviews); break;
      default: break;
    }
    return items;
  }, [search, category, sort, priceMax]);

  const clearFilters = () => { setSearch(''); setCategory('All'); setSort('default'); setPriceMax(2000); };
  const hasFilters = search || category !== 'All' || sort !== 'default' || priceMax < 2000;

  return (
    <div className="page-enter">
      {/* ── HERO ── */}
      <div ref={heroRef} className="relative overflow-hidden min-h-[540px] flex items-center">
        <ParticleBackground />

        {/* Animated mesh gradient */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full opacity-15 animate-float-slow"
            style={{ background: 'radial-gradient(circle, #6366f1, transparent 70%)', filter: 'blur(60px)' }} />
          <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full opacity-10 animate-float"
            style={{ background: 'radial-gradient(circle, #22d3ee, transparent 70%)', filter: 'blur(60px)', animationDelay: '3s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full opacity-8 animate-float-slow"
            style={{ background: 'radial-gradient(circle, #8b5cf6, transparent 70%)', filter: 'blur(80px)', animationDelay: '6s' }} />
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6 animate-fade-in-up"
              style={{
                animationFillMode: 'forwards',
                background: 'rgba(251,191,36,0.08)',
                border: '1px solid rgba(251,191,36,0.25)',
                color: '#fbbf24',
                backdropFilter: 'blur(10px)',
                boxShadow: '0 0 20px rgba(251,191,36,0.12)',
              }}>
              <span className="w-1.5 h-1.5 rounded-full animate-ping-slow" style={{ background: '#fbbf24' }} />
              <ShieldCheck size={14} style={{ color: '#fbbf24' }} />
              AI-Powered Fraud Detection Active
            </div>

            {/* Main heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-6 animate-fade-in-up delay-100"
              style={{ animationFillMode: 'forwards' }}>
              <span className="hero-title block">Shop Smarter.</span>
              <span className="hero-title block">Stay Safe.</span>
            </h1>

            <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-xl animate-fade-in-up delay-200"
              style={{ animationFillMode: 'forwards' }}>
              Every transaction analyzed by our AI in real time. Fake reviews detected. Fraud blocked. Shop with confidence.
            </p>

            {/* CTA */}
            <div className="flex flex-wrap gap-3 mb-12 animate-fade-in-up delay-300"
              style={{ animationFillMode: 'forwards' }}>
              <button
                onClick={() => document.getElementById('products-section').scrollIntoView({ behavior: 'smooth' })}
                className="btn-neon flex items-center gap-2 btn-ripple"
              >
                <Zap size={16} />
                Explore Products
                <ArrowRight size={16} />
              </button>
              <button className="btn-secondary flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-400" />
                How AI Works
              </button>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3 max-w-md">
              <HeroStat target={50000} suffix="+" label="Orders Protected" color="#fbbf24" delay={400} />
              <HeroStat target={2.1} prefix="$" suffix="M" label="Fraud Prevented" color="#34d399" decimals={1} delay={500} />
              <HeroStat target={99.2} suffix="%" label="AI Accuracy" color="#fbbf24" decimals={1} delay={600} />
            </div>
          </div>
        </div>
      </div>

      {/* ── Brand Marquee ── */}
      <div className="relative overflow-hidden py-4 border-y"
        style={{ borderColor: 'rgba(251,191,36,0.08)', background: 'rgba(255,255,255,0.015)' }}>
        <div className="flex">
          <div className="marquee-track gap-12 whitespace-nowrap">
            {[...MARQUEE_BRANDS, ...MARQUEE_BRANDS].map((brand, i) => (
              <span key={i} className="inline-flex items-center gap-2 font-bold text-sm uppercase tracking-widest mx-6 transition-colors cursor-default"
                style={{ color: 'var(--text-muted)' }}
                onMouseEnter={e => e.currentTarget.style.color = '#fbbf24'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}>
                <span className="w-1 h-1 rounded-full" style={{ background: 'rgba(251,191,36,0.4)' }} />
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Recently Viewed ── */}
      {recentlyViewed.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-2">
          <div className="flex items-center gap-2 mb-4">
            <Clock size={15} className="text-indigo-400" />
            <p className="text-gray-400 text-sm font-semibold uppercase tracking-widest">Recently Viewed</p>
          </div>
          <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
            {recentlyViewed.map(p => (
              <RecentCard key={p.id} product={p} onQuickView={handleQuickView} />
            ))}
          </div>
        </div>
      )}

      {/* ── Products Section ── */}
      <div id="products-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Section Header */}
        <div className="flex items-end justify-between mb-8">
          <div className="animate-fade-in-up" style={{ animationFillMode: 'forwards' }}>
            <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: '#f59e0b' }}>All Products</p>
            <h2 className="text-3xl font-black text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Featured <span className="gradient-text">Collection</span></h2>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 text-sm font-medium animate-fade-in delay-200"
            style={{ animationFillMode: 'forwards', color: '#34d399' }}>
            <ShieldCheck size={15} />
            AI Fraud Protected
          </div>
        </div>

        {/* Search + Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5 animate-fade-in-up delay-100"
          style={{ animationFillMode: 'forwards' }}>
          <div className="relative flex-1">
            <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />
            <input
              type="text"
              className="input-field pl-11 pr-10"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-300 transition-colors">
                <X size={14} />
              </button>
            )}
          </div>
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="input-field sm:w-48 cursor-pointer"
          >
            {SORT_OPTIONS.map(o => (
              <option key={o.value} value={o.value} style={{ background: '#0d0b1e' }}>{o.label}</option>
            ))}
          </select>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-all duration-300`}
            style={showFilters ? {
              background: 'rgba(251,191,36,0.08)',
              border: '1px solid rgba(251,191,36,0.3)',
              color: '#fbbf24',
            } : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'var(--text-secondary)' }}
          >
            <SlidersHorizontal size={15} />
            Filters
            {hasFilters && <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#fbbf24' }} />}
          </button>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="glass p-5 mb-5 animate-fade-in-down space-y-4">
            <div>
              <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-2.5">Category</p>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className="px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200"
                    style={category === cat ? {
                      background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                      color: '#0c0a08',
                      fontWeight: '700',
                      boxShadow: '0 4px 15px rgba(251,191,36,0.35)',
                    } : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'var(--text-muted)' }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-2">
                Max Price: <span className="text-white font-bold">${priceMax.toLocaleString()}</span>
              </p>
              <input type="range" min={0} max={2000} step={50} value={priceMax}
                onChange={e => setPriceMax(Number(e.target.value))}
                className="w-full max-w-xs cursor-pointer" style={{ accentColor: '#f59e0b' }} />
            </div>
            {hasFilters && (
              <button onClick={clearFilters} className="flex items-center gap-1.5 text-red-400 hover:text-red-300 text-xs transition-colors">
                <X size={12} /> Clear all filters
              </button>
            )}
          </div>
        )}

        {/* Category Tabs (when filters hidden) */}
        {!showFilters && (
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1 mb-6">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className="flex-shrink-0 px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200"
                style={category === cat ? {
                  background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                  color: '#0c0a08',
                  fontWeight: '700',
                  boxShadow: '0 4px 15px rgba(251,191,36,0.3)',
                } : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', color: 'var(--text-muted)' }}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Results count */}
        <p className="text-gray-600 text-sm mb-5">
          <span className="text-white font-semibold">{filtered.length}</span> products
          {category !== 'All' && <span> in <span className="text-indigo-400 font-medium">{category}</span></span>}
        </p>

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="py-20 text-center animate-fade-in">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-5"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <Search size={28} className="text-gray-700" />
            </div>
            <p className="text-gray-400 text-lg font-semibold">No products found</p>
            <p className="text-gray-700 text-sm mt-1">Try adjusting your search or filters</p>
            <button onClick={clearFilters} className="btn-secondary mt-5 py-2 px-5 text-sm">Clear Filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 stagger-container">
            {filtered.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                animDelay={i * 60}
                onQuickView={handleQuickView}
              />
            ))}
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </div>
  );
};

export default Home;
