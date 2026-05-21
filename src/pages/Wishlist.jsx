import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2, ArrowRight, Sparkles } from 'lucide-react';
import { selectWishlistItems, removeFromWishlist } from '../store/wishlistSlice';
import { addToCart } from '../store/cartSlice';
import QuickViewModal from '../components/QuickViewModal';
import toast from 'react-hot-toast';

const Wishlist = () => {
  const dispatch = useDispatch();
  const items = useSelector(selectWishlistItems);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    toast.success(`${product.name} added to cart!`, {
      icon: '🛒',
      style: { background: 'rgba(15,12,35,0.95)', color: '#fff', border: '1px solid rgba(99,102,241,0.3)', borderRadius: '12px' },
    });
  };

  const handleRemove = (id) => {
    dispatch(removeFromWishlist(id));
    toast.success('Removed from wishlist', {
      style: { background: 'rgba(15,12,35,0.95)', color: '#fff', border: '1px solid rgba(236,72,153,0.3)', borderRadius: '12px' },
    });
  };

  const handleAddAll = () => {
    items.forEach(p => dispatch(addToCart(p)));
    toast.success(`${items.length} items added to cart!`, {
      icon: '🛒',
      style: { background: 'rgba(15,12,35,0.95)', color: '#fff', border: '1px solid rgba(99,102,241,0.3)', borderRadius: '12px' },
    });
  };

  if (items.length === 0) {
    return (
      <div className="page-wrapper">
        <div className="max-w-md mx-auto text-center py-24 animate-fade-in">
          <div
            className="w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-6"
            style={{ background: 'rgba(236,72,153,0.1)', border: '1px solid rgba(236,72,153,0.2)' }}
          >
            <Heart size={36} className="text-pink-400" />
          </div>
          <h1 className="text-3xl font-black text-white mb-3">Your Wishlist is Empty</h1>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Save your favourite products here! Hit the ❤️ on any product card to add it.
          </p>
          <Link to="/" className="btn-primary inline-flex items-center gap-2">
            <Sparkles size={16} />
            Browse Products
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 animate-fade-in-up" style={{ animationFillMode: 'forwards' }}>
        <div>
          <p className="text-pink-400 text-xs font-bold uppercase tracking-widest mb-1">Saved Items</p>
          <h1 className="text-3xl font-black text-white">
            My <span style={{ background: 'linear-gradient(135deg, #f472b6, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Wishlist</span>
          </h1>
          <p className="text-gray-500 text-sm mt-1">{items.length} item{items.length !== 1 ? 's' : ''} saved</p>
        </div>
        {items.length > 0 && (
          <button
            onClick={handleAddAll}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white transition-all hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 4px 20px rgba(99,102,241,0.4)' }}
          >
            <ShoppingCart size={15} />
            Add All to Cart
          </button>
        )}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {items.map((product, i) => {
          const discount = product.originalPrice
            ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
            : 0;
          return (
            <div
              key={product.id}
              className="rounded-2xl overflow-hidden animate-fade-in-up group"
              style={{
                animationDelay: `${i * 60}ms`,
                animationFillMode: 'forwards',
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                backdropFilter: 'blur(20px)',
              }}
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden bg-gray-900">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(to top, rgba(13,11,30,0.7) 0%, transparent 60%)' }} />

                {discount > 0 && (
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-0.5 rounded-full text-xs font-bold"
                      style={{ background: 'rgba(239,68,68,0.2)', color: '#f87171', border: '1px solid rgba(239,68,68,0.3)' }}>
                      -{discount}%
                    </span>
                  </div>
                )}

                {/* Remove btn */}
                <button
                  onClick={() => handleRemove(product.id)}
                  className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110"
                  style={{ background: 'rgba(239,68,68,0.2)', border: '1px solid rgba(239,68,68,0.4)' }}
                >
                  <Trash2 size={12} className="text-red-400" />
                </button>

                {/* Quick view */}
                <button
                  onClick={() => setQuickViewProduct(product)}
                  className="absolute bottom-3 left-3 right-3 py-2 rounded-xl text-xs font-bold text-white opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0"
                  style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)' }}
                >
                  Quick View
                </button>
              </div>

              {/* Info */}
              <div className="p-4">
                <p className="text-indigo-400 text-[10px] font-bold uppercase tracking-widest mb-1">{product.category}</p>
                <Link to={`/product/${product.id}`}>
                  <h3 className="text-gray-100 font-semibold text-sm line-clamp-2 hover:text-white transition-colors">{product.name}</h3>
                </Link>

                <div className="flex items-baseline gap-1.5 mt-2">
                  <span className="text-white font-black text-lg">${product.price.toFixed(2)}</span>
                  {product.originalPrice && (
                    <span className="text-gray-600 text-xs line-through">${product.originalPrice.toFixed(2)}</span>
                  )}
                </div>

                <button
                  onClick={() => handleAddToCart(product)}
                  className="mt-3 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold text-white transition-all hover:scale-[1.02] active:scale-95"
                  style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', boxShadow: '0 4px 12px rgba(99,102,241,0.3)' }}
                >
                  <ShoppingCart size={13} />
                  Add to Cart
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </div>
  );
};

export default Wishlist;
