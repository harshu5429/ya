import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingCart, ArrowRight, ShieldCheck, Package, Tag, X, CheckCircle } from 'lucide-react';
import { removeFromCart, updateQuantity, selectCartItems, selectCartTotal } from '../store/cartSlice';
import toast from 'react-hot-toast';

const PROMO_CODES = {
  'NEXA10':    { type: 'percent', value: 10, label: '10% off' },
  'SAVE20':    { type: 'fixed',   value: 20, label: '$20 off' },
  'FREESHIP':  { type: 'shipping', value: 0, label: 'Free Shipping' },
  'WELCOME15': { type: 'percent', value: 15, label: '15% off' },
};

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div className="card p-4 flex items-center gap-4 animate-fade-in">
      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-xl flex-shrink-0 bg-gray-800" />
      <div className="flex-1 min-w-0">
        <p className="text-indigo-400 text-xs font-semibold uppercase mb-0.5">{item.category}</p>
        <h3 className="text-gray-200 font-semibold text-sm line-clamp-1">{item.name}</h3>
        <p className="text-white font-bold mt-1">${item.price.toFixed(2)}</p>
      </div>

      {/* Quantity controls */}
      <div className="flex items-center gap-0 bg-gray-800 rounded-lg border border-gray-700">
        <button
          onClick={() => {
            if (item.quantity <= 1) {
              dispatch(removeFromCart(item.id));
              toast.success('Item removed from cart', { style: { background: '#1f2937', color: '#fff', border: '1px solid #374151' } });
            } else {
              dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
            }
          }}
          className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
        >
          <Minus size={14} />
        </button>
        <span className="w-8 text-center text-white text-sm font-semibold">{item.quantity}</span>
        <button
          onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
          className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
        >
          <Plus size={14} />
        </button>
      </div>

      <div className="text-right hidden sm:block">
        <p className="text-white font-bold">${(item.price * item.quantity).toFixed(2)}</p>
        <p className="text-gray-500 text-xs">{item.quantity}× ${item.price.toFixed(2)}</p>
      </div>

      <button
        onClick={() => {
          dispatch(removeFromCart(item.id));
          toast.success('Removed from cart', { style: { background: '#1f2937', color: '#fff', border: '1px solid #374151' } });
        }}
        className="w-8 h-8 flex items-center justify-center rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-all"
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
};

const Cart = () => {
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    const promo = PROMO_CODES[code];
    if (promo) {
      setAppliedPromo({ code, ...promo });
      setPromoError('');
      setPromoInput('');
      toast.success(`Promo code applied: ${promo.label}! 🎉`, {
        style: { background: 'rgba(15,12,35,0.95)', color: '#fff', border: '1px solid rgba(52,211,153,0.3)', borderRadius: '12px' },
      });
    } else {
      setPromoError('Invalid promo code. Try NEXA10 or FREESHIP!');
    }
  };

  const removePromo = () => {
    setAppliedPromo(null);
    toast.success('Promo code removed', { style: { background: '#1f2937', color: '#fff', border: '1px solid #374151' } });
  };

  const baseShipping = total >= 50 ? 0 : 9.99;
  const shipping = appliedPromo?.type === 'shipping' ? 0 : baseShipping;
  const tax = total * 0.08;

  let discount = 0;
  if (appliedPromo?.type === 'percent') discount = total * (appliedPromo.value / 100);
  if (appliedPromo?.type === 'fixed') discount = Math.min(appliedPromo.value, total);

  const finalTotal = total - discount + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="page-wrapper">
        <div className="max-w-md mx-auto text-center py-20 animate-fade-in">
          <div className="w-20 h-20 bg-gray-800 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <ShoppingCart size={32} className="text-gray-600" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
          <p className="text-gray-400 mb-8">Discover our AI-protected products and start shopping.</p>
          <Link to="/" className="btn-primary inline-flex items-center gap-2">
            <Package size={16} />
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="section-title">Shopping Cart</h1>
          <p className="section-subtitle">{items.length} item{items.length !== 1 ? 's' : ''} in your cart</p>
        </div>
        <div className="flex items-center gap-2 text-emerald-400 text-sm">
          <ShieldCheck size={16} />
          <span>AI Fraud Protection Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Items list */}
        <div className="lg:col-span-2 space-y-3">
          {items.map(item => <CartItem key={item.id} item={item} />)}

          {/* Free shipping notice */}
          {total < 50 && (
            <div className="alert-warning">
              <Package size={16} />
              <span>Add <strong>${(50 - total).toFixed(2)}</strong> more for free shipping!</span>
            </div>
          )}
          {total >= 50 && (
            <div className="alert-safe">
              <ShieldCheck size={16} />
              <span>🎉 You qualify for free shipping!</span>
            </div>
          )}
        </div>

        {/* Order summary */}
        <div className="lg:col-span-1">
          <div className="card p-5 sticky top-20 space-y-4">
            <h3 className="text-white font-bold text-lg">Order Summary</h3>

            {/* Promo code */}
            <div>
              <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Tag size={12} /> Promo Code
              </p>
              {appliedPromo ? (
                <div className="flex items-center justify-between px-3 py-2.5 rounded-xl animate-fade-in"
                  style={{ background: 'rgba(52,211,153,0.08)', border: '1px solid rgba(52,211,153,0.25)' }}>
                  <div className="flex items-center gap-2">
                    <CheckCircle size={14} className="text-emerald-400" />
                    <div>
                      <p className="text-emerald-400 text-xs font-bold">{appliedPromo.code}</p>
                      <p className="text-gray-400 text-xs">{appliedPromo.label} applied</p>
                    </div>
                  </div>
                  <button onClick={removePromo} className="text-gray-500 hover:text-red-400 transition-colors">
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={e => { setPromoInput(e.target.value); setPromoError(''); }}
                    onKeyDown={e => e.key === 'Enter' && handleApplyPromo()}
                    placeholder="Enter code..."
                    className="flex-1 input-field py-2.5 text-sm"
                  />
                  <button
                    onClick={handleApplyPromo}
                    className="px-4 py-2 rounded-xl text-sm font-bold text-white transition-all hover:scale-105"
                    style={{ background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}
                  >
                    Apply
                  </button>
                </div>
              )}
              {promoError && <p className="text-red-400 text-xs mt-1.5">{promoError}</p>}
              {!appliedPromo && (
                <p className="text-gray-600 text-xs mt-1">Try: NEXA10 · FREESHIP · SAVE20 · WELCOME15</p>
              )}
            </div>

            {/* Price breakdown */}
            <div className="space-y-3">
              {[
                { label: 'Subtotal', value: `$${total.toFixed(2)}` },
                ...(discount > 0 ? [{ label: `Discount (${appliedPromo.code})`, value: `-$${discount.toFixed(2)}`, green: true }] : []),
                { label: 'Shipping', value: shipping === 0 ? 'FREE 🎉' : `$${shipping.toFixed(2)}` },
                { label: 'Tax (8%)', value: `$${tax.toFixed(2)}` },
              ].map(({ label, value, green }) => (
                <div key={label} className="flex justify-between text-sm">
                  <span className="text-gray-400">{label}</span>
                  <span className={green ? 'text-emerald-400 font-semibold' : value === 'FREE 🎉' ? 'text-emerald-400 font-semibold' : 'text-gray-200'}>
                    {value}
                  </span>
                </div>
              ))}
              <div className="border-t border-gray-800 pt-3 flex justify-between">
                <span className="text-white font-bold">Total</span>
                <span className="text-white font-bold text-xl">${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* AI fraud badge */}
            <div className="flex items-center gap-2 p-3 bg-indigo-600/10 border border-indigo-500/20 rounded-xl">
              <ShieldCheck size={16} className="text-indigo-400" />
              <span className="text-indigo-300 text-xs">Your order will be AI fraud-checked at checkout</span>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              Proceed to Checkout
              <ArrowRight size={16} />
            </button>
            <Link to="/" className="btn-ghost w-full flex items-center justify-center mt-2 text-sm">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
