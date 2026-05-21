import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  ShoppingCart, Star, Shield, Check, Truck, RotateCcw,
  ChevronLeft, Plus, Minus, Zap, Award, Heart
} from 'lucide-react';
import { addToCart, selectCartItems } from '../store/cartSlice';
import { toggleWishlist, selectIsWishlisted } from '../store/wishlistSlice';
import { MOCK_PRODUCTS, MOCK_REVIEWS, simulateReviewCheck } from '../services/api';
import ReviewCard from '../components/ReviewCard';
import toast from 'react-hot-toast';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);

  const product = MOCK_PRODUCTS.find(p => p.id === Number(id));
  const reviews = MOCK_REVIEWS.filter(r => r.productId === Number(id));
  const isWishlisted = useSelector(selectIsWishlisted(Number(id)));

  const [qty, setQty] = useState(1);
  const [reviewForm, setReviewForm] = useState({ rating: 5, text: '' });
  const [newReview, setNewReview] = useState(null);
  const [submittingReview, setSubmittingReview] = useState(false);

  // Track recently viewed
  useEffect(() => {
    if (!product) return;
    try {
      const saved = localStorage.getItem('recentlyViewed');
      const prev = saved ? JSON.parse(saved) : [];
      const filtered = prev.filter(p => p.id !== product.id);
      const updated = [product, ...filtered].slice(0, 8);
      localStorage.setItem('recentlyViewed', JSON.stringify(updated));
    } catch {}
  }, [product]);

  const inCart = cartItems.find(i => i.id === product?.id);

  const handleWishlist = () => {
    dispatch(toggleWishlist(product));
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Saved to wishlist ❤️', {
      style: { background: 'rgba(15,12,35,0.95)', color: '#fff', border: '1px solid rgba(236,72,153,0.3)', borderRadius: '12px' },
    });
  };

  if (!product) {
    return (
      <div className="page-wrapper text-center py-20">
        <p className="text-gray-400 text-xl">Product not found.</p>
        <button onClick={() => navigate('/')} className="btn-primary mt-4">Back to Shop</button>
      </div>
    );
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) dispatch(addToCart(product));
    toast.success(`${qty}× ${product.name} added to cart!`, {
      icon: '🛒',
      style: { background: '#1f2937', color: '#fff', border: '1px solid #374151' },
    });
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!reviewForm.text.trim()) { toast.error('Please write your review'); return; }
    setSubmittingReview(true);
    await new Promise(r => setTimeout(r, 1000));
    const aiResult = simulateReviewCheck(reviewForm.text, reviewForm.rating);
    const review = {
      id: Date.now(),
      productId: product.id,
      user: 'You',
      avatar: 'Y',
      rating: reviewForm.rating,
      text: reviewForm.text,
      date: new Date().toISOString().split('T')[0],
      aiScore: aiResult.score,
      isGenuine: aiResult.isGenuine,
      verified: false,
    };
    setNewReview(review);
    setReviewForm({ rating: 5, text: '' });
    setSubmittingReview(false);
    toast.success(`Review submitted! AI Score: ${aiResult.score}/100`, {
      style: { background: '#1f2937', color: '#fff', border: '1px solid #374151' },
    });
  };

  const allReviews = newReview ? [newReview, ...reviews] : reviews;
  const avgRating = allReviews.length
    ? allReviews.reduce((s, r) => s + r.rating, 0) / allReviews.length
    : product.rating;

  return (
    <div className="page-wrapper">
      {/* Back */}
      <button onClick={() => navigate(-1)} className="flex items-center gap-1.5 text-gray-400 hover:text-white text-sm mb-6 transition-colors group">
        <ChevronLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
        Back to Shop
      </button>

      {/* Product Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Image */}
        <div className="card overflow-hidden">
          <div className="aspect-square bg-gray-800 relative">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            {product.badge && (
              <div className="absolute top-4 left-4">
                <span className="badge bg-indigo-600 text-white border-0 shadow-lg">
                  <Award size={10} />
                  {product.badge}
                </span>
              </div>
            )}
            {discount > 0 && (
              <div className="absolute top-4 right-4">
                <span className="badge bg-red-600 text-white border-0 shadow-lg text-sm px-3 py-1.5">
                  -{discount}% OFF
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col gap-5">
          <div>
            <p className="text-indigo-400 text-sm font-semibold uppercase tracking-wider mb-2">{product.category}</p>
            <h1 className="text-3xl font-bold text-white leading-tight mb-3">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={16} className={s <= Math.round(avgRating) ? 'star-filled fill-current' : 'star-empty'} />
                ))}
              </div>
              <span className="text-white font-semibold">{avgRating.toFixed(1)}</span>
              <span className="text-gray-500 text-sm">({product.reviews.toLocaleString()} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-5">
              <span className="text-4xl font-black text-white">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <>
                  <span className="text-gray-500 text-xl line-through">${product.originalPrice.toFixed(2)}</span>
                  <span className="badge-danger text-sm px-3 py-1.5">Save ${(product.originalPrice - product.price).toFixed(2)}</span>
                </>
              )}
            </div>

            <p className="text-gray-300 leading-relaxed">{product.description}</p>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Shield, label: 'AI Fraud Protected', color: 'indigo' },
              { icon: Truck, label: 'Free Shipping', color: 'emerald' },
              { icon: RotateCcw, label: '30-Day Returns', color: 'amber' },
            ].map(({ icon: Icon, label, color }) => (
              <div key={label} className={`flex flex-col items-center gap-1.5 p-3 rounded-xl bg-${color}-500/10 border border-${color}-500/20`}>
                <Icon size={18} className={`text-${color}-400`} />
                <span className="text-gray-300 text-xs text-center font-medium">{label}</span>
              </div>
            ))}
          </div>

          {/* Stock */}
          <div className="flex items-center gap-2">
            {product.stock > 0 ? (
              <>
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-emerald-400 text-sm font-medium">
                  In Stock {product.stock <= 10 && `— Only ${product.stock} left!`}
                </span>
              </>
            ) : (
              <span className="text-red-400 text-sm font-medium">Out of Stock</span>
            )}
          </div>

            {/* Quantity + Add to Cart */}
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-0 bg-gray-800 rounded-xl border border-gray-700">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="w-10 text-center text-white font-semibold">{qty}</span>
                <button
                  onClick={() => setQty(Math.min(product.stock, qty + 1))}
                  className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="btn-primary flex-1 flex items-center justify-center gap-2"
              >
                <ShoppingCart size={17} />
                {inCart ? 'Add More to Cart' : 'Add to Cart'}
              </button>

              <button
                onClick={() => { handleAddToCart(); navigate('/checkout'); }}
                className="btn-secondary flex items-center gap-2 px-5"
              >
                <Zap size={16} />
                Buy Now
              </button>

              {/* Wishlist toggle */}
              <button
                onClick={handleWishlist}
                className="w-11 h-11 flex items-center justify-center rounded-xl transition-all duration-200 hover:scale-110"
                style={{
                  background: isWishlisted ? 'rgba(236,72,153,0.15)' : 'rgba(255,255,255,0.05)',
                  border: isWishlisted ? '1px solid rgba(236,72,153,0.4)' : '1px solid rgba(255,255,255,0.1)',
                }}
                title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart size={18} className={isWishlisted ? 'fill-pink-400 text-pink-400' : 'text-gray-400'} />
              </button>
            </div>

          {inCart && (
            <div className="alert-safe">
              <Check size={16} />
              <span>Already in your cart ({inCart.quantity}× added)</span>
            </div>
          )}
        </div>
      </div>

      {/* Reviews Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Review list */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="section-title">Customer Reviews</h2>
              <p className="section-subtitle">AI-verified review authenticity scores</p>
            </div>
            <div className="flex items-center gap-2">
              <Shield size={16} className="text-indigo-400" />
              <span className="text-indigo-400 text-sm font-medium">AI Verified</span>
            </div>
          </div>
          <div className="space-y-3">
            {allReviews.length === 0 ? (
              <div className="card p-8 text-center">
                <p className="text-gray-400">No reviews yet. Be the first!</p>
              </div>
            ) : (
              allReviews.map(r => <ReviewCard key={r.id} review={r} />)
            )}
          </div>
        </div>

        {/* Write review */}
        <div>
          <h2 className="section-title mb-4">Write a Review</h2>
          <div className="card p-5 sticky top-20">
            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Your Rating</label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map(s => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setReviewForm({ ...reviewForm, rating: s })}
                      className="transition-transform hover:scale-110"
                    >
                      <Star
                        size={24}
                        className={s <= reviewForm.rating ? 'star-filled fill-current' : 'star-empty'}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-1.5">Your Review</label>
                <textarea
                  rows={4}
                  className="input-field resize-none"
                  placeholder="Share your experience with this product..."
                  value={reviewForm.text}
                  onChange={e => setReviewForm({ ...reviewForm, text: e.target.value })}
                />
              </div>

              <div className="alert-warning text-xs">
                <Shield size={14} />
                <span>Our AI will score your review for authenticity before publishing.</span>
              </div>

              <button type="submit" disabled={submittingReview} className="btn-primary w-full flex items-center justify-center gap-2">
                {submittingReview
                  ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  : 'Submit Review'
                }
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
