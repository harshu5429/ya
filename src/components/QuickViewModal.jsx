import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  X, ShoppingCart, Heart, Star, Shield, Truck, RotateCcw,
  ArrowRight, Zap, Award
} from 'lucide-react';
import { addToCart } from '../store/cartSlice';
import { toggleWishlist, selectIsWishlisted } from '../store/wishlistSlice';
import toast from 'react-hot-toast';

const QuickViewModal = ({ product, onClose }) => {
  const dispatch = useDispatch();
  const isWishlisted = useSelector(selectIsWishlisted(product?.id));

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  if (!product) return null;

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = (e) => {
    e.stopPropagation();
    dispatch(addToCart(product));
    toast.success(`Added to cart!`, {
      icon: '🛒',
      style: { background: 'rgba(15,12,35,0.95)', color: '#fff', border: '1px solid rgba(99,102,241,0.3)', borderRadius: '12px' },
    });
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    dispatch(toggleWishlist(product));
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist! ❤️', {
      style: { background: 'rgba(15,12,35,0.95)', color: '#fff', border: '1px solid rgba(236,72,153,0.3)', borderRadius: '12px' },
    });
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(12px)' }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto animate-fade-in-up rounded-2xl"
        style={{
          background: 'linear-gradient(135deg, rgba(13,11,30,0.98), rgba(18,14,40,0.98))',
          border: '1px solid rgba(99,102,241,0.25)',
          boxShadow: '0 25px 80px rgba(0,0,0,0.6), 0 0 60px rgba(99,102,241,0.1)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center rounded-xl text-gray-400 hover:text-white transition-all duration-200 hover:rotate-90"
          style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
        >
          <X size={16} />
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2">
          {/* Image */}
          <div className="relative overflow-hidden rounded-tl-2xl rounded-bl-2xl sm:rounded-tr-none rounded-tr-2xl" style={{ minHeight: '280px', background: 'rgba(255,255,255,0.02)' }}>
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              style={{ minHeight: '280px' }}
            />
            {/* Overlays */}
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: 'linear-gradient(135deg, transparent 60%, rgba(13,11,30,0.7))' }} />
            {product.badge && (
              <div className="absolute top-3 left-3">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold"
                  style={{ background: 'rgba(99,102,241,0.2)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.4)', backdropFilter: 'blur(10px)' }}>
                  <Award size={10} />
                  {product.badge}
                </span>
              </div>
            )}
            {discount > 0 && (
              <div className="absolute top-3 right-3">
                <span className="px-2 py-0.5 rounded-full text-xs font-bold"
                  style={{ background: 'rgba(239,68,68,0.2)', color: '#f87171', border: '1px solid rgba(239,68,68,0.3)' }}>
                  -{discount}%
                </span>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="p-6 flex flex-col gap-4">
            <div>
              <p className="text-indigo-400 text-xs font-bold uppercase tracking-widest mb-1">{product.category}</p>
              <h2 className="text-white text-xl font-bold leading-tight">{product.name}</h2>
            </div>

            {/* Stars */}
            <div className="flex items-center gap-2">
              <div className="flex">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={13} className={s <= Math.round(product.rating) ? 'star-filled fill-current' : 'star-empty'} />
                ))}
              </div>
              <span className="text-white font-semibold text-sm">{product.rating}</span>
              <span className="text-gray-500 text-xs">({product.reviews.toLocaleString()})</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-white">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-gray-500 line-through text-sm">${product.originalPrice.toFixed(2)}</span>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">{product.description}</p>

            {/* Stock */}
            <div className="flex items-center gap-2">
              {product.stock > 0 ? (
                <>
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-emerald-400 text-xs font-medium">
                    In Stock {product.stock <= 10 && `— Only ${product.stock} left!`}
                  </span>
                </>
              ) : (
                <span className="text-red-400 text-xs font-medium">Out of Stock</span>
              )}
            </div>

            {/* Trust icons */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { icon: Shield, label: 'AI Protected', color: '#818cf8' },
                { icon: Truck, label: 'Free Ship', color: '#34d399' },
                { icon: RotateCcw, label: '30-Day Return', color: '#fbbf24' },
              ].map(({ icon: Icon, label, color }) => (
                <div key={label} className="flex flex-col items-center gap-1 p-2 rounded-xl"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <Icon size={14} style={{ color }} />
                  <span className="text-gray-400 text-[10px] text-center">{label}</span>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-2 mt-auto">
              <button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-white transition-all duration-200 hover:scale-[1.02] active:scale-95"
                style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 4px 20px rgba(99,102,241,0.4)' }}
              >
                <ShoppingCart size={15} />
                Add to Cart
              </button>
              <button
                onClick={handleWishlist}
                className="w-11 h-11 flex items-center justify-center rounded-xl transition-all duration-200 hover:scale-110"
                style={{
                  background: isWishlisted ? 'rgba(236,72,153,0.2)' : 'rgba(255,255,255,0.05)',
                  border: isWishlisted ? '1px solid rgba(236,72,153,0.4)' : '1px solid rgba(255,255,255,0.1)',
                }}
              >
                <Heart
                  size={16}
                  className={isWishlisted ? 'fill-pink-400 text-pink-400' : 'text-gray-400'}
                />
              </button>
            </div>

            <Link
              to={`/product/${product.id}`}
              onClick={onClose}
              className="flex items-center justify-center gap-1.5 text-indigo-400 hover:text-indigo-300 text-xs font-medium transition-colors"
            >
              View Full Details
              <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
