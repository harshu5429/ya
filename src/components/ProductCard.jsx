import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ShoppingCart, Star, Zap, Eye, Heart } from 'lucide-react';
import { addToCart } from '../store/cartSlice';
import { toggleWishlist, selectIsWishlisted } from '../store/wishlistSlice';
import toast from 'react-hot-toast';
import { useState } from 'react';

const ProductCard = ({ product, animDelay = 0, onQuickView }) => {
  const dispatch = useDispatch();
  const isWishlisted = useSelector(selectIsWishlisted(product.id));
  const [isAdding, setIsAdding] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);
    dispatch(addToCart(product));
    toast.success(`Added to cart!`, {
      icon: '🛒',
      style: { background: 'rgba(12,10,8,0.97)', color: '#fff', border: '1px solid rgba(251,191,36,0.3)', borderRadius: '12px' },
    });
    setTimeout(() => setIsAdding(false), 600);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(product));
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Saved to wishlist ❤️', {
      style: { background: 'rgba(12,10,8,0.97)', color: '#fff', border: '1px solid rgba(244,63,94,0.3)', borderRadius: '12px' },
    });
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.(product);
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * -10;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const badgeColors = {
    'Best Seller': { bg: 'rgba(251,191,36,0.15)', color: '#fbbf24', border: 'rgba(251,191,36,0.35)' },
    'Hot':         { bg: 'rgba(239,68,68,0.15)',  color: '#f87171', border: 'rgba(239,68,68,0.35)' },
    'New':         { bg: 'rgba(52,211,153,0.15)', color: '#34d399', border: 'rgba(52,211,153,0.35)' },
    'Premium':     { bg: 'rgba(251,191,36,0.12)', color: '#fcd34d', border: 'rgba(251,191,36,0.3)' },
    'Sale':        { bg: 'rgba(251,191,36,0.12)', color: '#fbbf24', border: 'rgba(251,191,36,0.3)' },
    'Top Rated':   { bg: 'rgba(16,185,129,0.15)', color: '#34d399', border: 'rgba(16,185,129,0.35)' },
    "Editor's Choice": { bg: 'rgba(251,113,133,0.15)', color: '#fb7185', border: 'rgba(251,113,133,0.35)' },
  };
  const bColor = badgeColors[product.badge] || badgeColors['New'];

  return (
    <div
      className="opacity-0-start animate-fade-in-up"
      style={{ animationDelay: `${animDelay}ms`, animationFillMode: 'forwards' }}
    >
      <Link to={`/product/${product.id}`} className="block group perspective">
        <div
          className="relative rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)',
            backdropFilter: 'blur(20px)',
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transformStyle: 'preserve-3d',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            transition: 'transform 0.15s ease, box-shadow 0.3s ease, border-color 0.3s ease',
          }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          {/* Hover glow overlay */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
            style={{ background: 'radial-gradient(circle at 50% 0%, rgba(99,102,241,0.12), transparent 70%)' }} />

          {/* Image */}
          <div className="relative overflow-hidden aspect-square bg-gray-900">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: 'linear-gradient(to top, rgba(13,11,30,0.8) 0%, transparent 60%)' }} />

            {/* Wishlist button — always visible */}
            <button
              onClick={handleWishlist}
              className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full transition-all duration-200 hover:scale-110 z-10"
              style={{
                background: isWishlisted ? 'rgba(236,72,153,0.25)' : 'rgba(0,0,0,0.4)',
                border: isWishlisted ? '1px solid rgba(236,72,153,0.5)' : '1px solid rgba(255,255,255,0.15)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <Heart
                size={13}
                className={isWishlisted ? 'fill-pink-400 text-pink-400' : 'text-gray-300'}
              />
            </button>

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5">
              {product.badge && (
                <span
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold discount-badge"
                  style={{ background: bColor.bg, color: bColor.color, border: `1px solid ${bColor.border}`, backdropFilter: 'blur(10px)' }}
                >
                  <Zap size={9} />
                  {product.badge}
                </span>
              )}
              {discount > 0 && (
                <span
                  className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold"
                  style={{ background: 'rgba(239,68,68,0.2)', color: '#f87171', border: '1px solid rgba(239,68,68,0.3)' }}
                >
                  -{discount}%
                </span>
              )}
            </div>

            {/* Actions */}
            <div className="absolute inset-x-3 bottom-3 flex gap-2 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <button
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${isAdding ? 'scale-95' : ''}`}
                style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)', boxShadow: '0 4px 15px rgba(251,191,36,0.4)', color: '#0c0a08' }}
              >
                <ShoppingCart size={13} />
                {isAdding ? 'Added!' : 'Add to Cart'}
              </button>
              <button
                onClick={handleQuickView}
                className="w-10 h-10 flex items-center justify-center rounded-xl text-gray-300 hover:text-white transition-colors"
                style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)' }}
                title="Quick View"
              >
                <Eye size={14} />
              </button>
            </div>
          </div>

          {/* Info */}
          <div className="p-4 space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: '#f59e0b' }}>{product.category}</p>
            <h3 className="text-gray-100 font-semibold text-sm leading-tight line-clamp-2 group-hover:text-white transition-colors duration-200">
              {product.name}
            </h3>

            {/* Stars */}
            <div className="flex items-center gap-1.5">
              <div className="flex">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={11} className={s <= Math.round(product.rating) ? 'star-filled fill-current' : 'star-empty'} />
                ))}
              </div>
              <span className="text-gray-500 text-xs">{product.rating} <span className="text-gray-700">({(product.reviews/1000).toFixed(1)}k)</span></span>
            </div>

            {/* Price */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-baseline gap-1.5">
                <span className="text-white font-black text-lg">${product.price.toFixed(2)}</span>
                {product.originalPrice && (
                  <span className="text-gray-600 text-xs line-through">${product.originalPrice.toFixed(2)}</span>
                )}
              </div>
              {product.stock <= 10 && (
                <span className="text-amber-400 text-[10px] font-semibold animate-pulse">
                  ⚡ {product.stock} left
                </span>
              )}
            </div>
          </div>

          {/* Bottom glow line on hover */}
          <div className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(251,191,36,0.5), rgba(16,185,129,0.4), rgba(251,191,36,0.5), transparent)' }} />
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
