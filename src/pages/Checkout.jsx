import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Shield, CreditCard, MapPin, User, Package, CheckCircle,
  AlertTriangle, Loader, ArrowRight, Lock
} from 'lucide-react';
import { selectCartItems, selectCartTotal, clearCart } from '../store/cartSlice';
import { selectUser } from '../store/authSlice';
import { simulateFraudCheck } from '../services/api';
import FraudAlert from '../components/FraudAlert';
import toast from 'react-hot-toast';

const steps = ['Shipping', 'Payment', 'AI Check', 'Confirm'];

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const user = useSelector(selectUser);

  const [step, setStep] = useState(0);
  const [shipping, setShipping] = useState({ name: user?.name || '', address: '', city: '', zip: '', country: 'US' });
  const [payment, setPayment] = useState({ cardNumber: '', expiry: '', cvv: '', cardName: '' });
  const [fraudResult, setFraudResult] = useState(null);
  const [checking, setChecking] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId] = useState(`ORD-${Date.now().toString().slice(-6)}`);

  const shipping2 = total >= 50 ? 0 : 9.99;
  const tax = total * 0.08;
  const finalTotal = total + shipping2 + tax;

  if (items.length === 0 && !orderPlaced) {
    navigate('/cart');
    return null;
  }

  const runFraudCheck = async () => {
    setChecking(true);
    setStep(2);
    await new Promise(r => setTimeout(r, 2200));

    const result = simulateFraudCheck({
      total: finalTotal,
      email: user?.email || '',
      address: `${shipping.address} ${shipping.city}`,
      cardLast4: payment.cardNumber.slice(-4),
      itemCount: items.reduce((s, i) => s + i.quantity, 0),
      isNewUser: !user,
    });

    setFraudResult(result);
    setChecking(false);
    setStep(3);
  };

  const handlePlaceOrder = async () => {
    setChecking(true);
    await new Promise(r => setTimeout(r, 1500));
    dispatch(clearCart());
    setOrderPlaced(true);
    toast.success('Order placed successfully! 🎉', {
      style: { background: '#1f2937', color: '#fff', border: '1px solid #374151' },
    });
  };

  const formatCard = (v) => v.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})/g, '$1 ').trim();
  const formatExpiry = (v) => v.replace(/\D/g, '').slice(0, 4).replace(/(\d{2})(\d)/, '$1/$2');

  // ── Order Placed Success ──
  if (orderPlaced) {
    return (
      <div className="page-wrapper">
        <div className="max-w-md mx-auto text-center py-16 animate-slide-up">
          <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6 glow-green">
            <CheckCircle size={40} className="text-emerald-400" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Order Confirmed!</h1>
          <p className="text-gray-400 mb-2">Your order has been placed successfully.</p>
          <p className="text-indigo-400 font-bold text-lg mb-6">#{orderId}</p>

          {fraudResult && (
            <div className="mb-6 text-left">
              <FraudAlert result={fraudResult} />
            </div>
          )}

          <div className="flex gap-3 justify-center">
            <button onClick={() => navigate('/orders')} className="btn-primary flex items-center gap-2">
              <Package size={16} />
              Track Order
            </button>
            <button onClick={() => navigate('/')} className="btn-secondary">
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <h1 className="section-title mb-1">Checkout</h1>
      <p className="section-subtitle mb-8">AI fraud detection runs before every order</p>

      {/* Progress Steps */}
      <div className="flex items-center mb-8 overflow-x-auto">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center flex-shrink-0">
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
              i === step ? 'bg-indigo-600 text-white' :
              i < step ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30' :
              'bg-gray-800/60 text-gray-500'
            }`}>
              {i < step ? <CheckCircle size={14} /> : i === 2 ? <Shield size={14} /> : null}
              {i + 1}. {s}
            </div>
            {i < steps.length - 1 && (
              <div className={`w-8 h-0.5 mx-1 flex-shrink-0 ${i < step ? 'bg-emerald-500/50' : 'bg-gray-800'}`} />
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left panel */}
        <div className="lg:col-span-2 space-y-5">
          {/* Step 0: Shipping */}
          {step === 0 && (
            <div className="card p-6 animate-fade-in">
              <div className="flex items-center gap-2 mb-5">
                <MapPin size={18} className="text-indigo-400" />
                <h2 className="text-white font-bold">Shipping Address</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-gray-400 text-xs mb-1.5 font-medium">Full Name</label>
                  <input className="input-field" placeholder="John Doe" value={shipping.name} onChange={e => setShipping({ ...shipping, name: e.target.value })} />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-gray-400 text-xs mb-1.5 font-medium">Street Address</label>
                  <input className="input-field" placeholder="123 Main Street, Apt 4" value={shipping.address} onChange={e => setShipping({ ...shipping, address: e.target.value })} />
                </div>
                <div>
                  <label className="block text-gray-400 text-xs mb-1.5 font-medium">City</label>
                  <input className="input-field" placeholder="New York" value={shipping.city} onChange={e => setShipping({ ...shipping, city: e.target.value })} />
                </div>
                <div>
                  <label className="block text-gray-400 text-xs mb-1.5 font-medium">ZIP Code</label>
                  <input className="input-field" placeholder="10001" value={shipping.zip} onChange={e => setShipping({ ...shipping, zip: e.target.value })} />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-gray-400 text-xs mb-1.5 font-medium">Country</label>
                  <select className="input-field" value={shipping.country} onChange={e => setShipping({ ...shipping, country: e.target.value })}>
                    <option value="US" className="bg-gray-900">United States</option>
                    <option value="UK" className="bg-gray-900">United Kingdom</option>
                    <option value="IN" className="bg-gray-900">India</option>
                    <option value="CA" className="bg-gray-900">Canada</option>
                  </select>
                </div>
              </div>
              <button
                onClick={() => { if (!shipping.name || !shipping.address || !shipping.city) { toast.error('Please fill shipping details'); return; } setStep(1); }}
                className="btn-primary mt-5 flex items-center gap-2"
              >
                Continue to Payment <ArrowRight size={16} />
              </button>
            </div>
          )}

          {/* Step 1: Payment */}
          {step === 1 && (
            <div className="card p-6 animate-fade-in">
              <div className="flex items-center gap-2 mb-5">
                <CreditCard size={18} className="text-indigo-400" />
                <h2 className="text-white font-bold">Payment Details</h2>
                <Lock size={14} className="text-emerald-400 ml-auto" />
                <span className="text-emerald-400 text-xs">SSL Secured</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-gray-400 text-xs mb-1.5 font-medium">Card Number</label>
                  <input
                    className="input-field font-mono"
                    placeholder="1234 5678 9012 3456"
                    value={payment.cardNumber}
                    onChange={e => setPayment({ ...payment, cardNumber: formatCard(e.target.value) })}
                    maxLength={19}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-gray-400 text-xs mb-1.5 font-medium">Cardholder Name</label>
                  <input className="input-field" placeholder="John Doe" value={payment.cardName} onChange={e => setPayment({ ...payment, cardName: e.target.value })} />
                </div>
                <div>
                  <label className="block text-gray-400 text-xs mb-1.5 font-medium">Expiry Date</label>
                  <input className="input-field font-mono" placeholder="MM/YY" value={payment.expiry} onChange={e => setPayment({ ...payment, expiry: formatExpiry(e.target.value) })} maxLength={5} />
                </div>
                <div>
                  <label className="block text-gray-400 text-xs mb-1.5 font-medium">CVV</label>
                  <input className="input-field font-mono" placeholder="123" value={payment.cvv} onChange={e => setPayment({ ...payment, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })} maxLength={4} />
                </div>
              </div>
              <div className="flex gap-3 mt-5">
                <button onClick={() => setStep(0)} className="btn-secondary px-4">Back</button>
                <button
                  onClick={() => { if (!payment.cardNumber || !payment.cardName || !payment.expiry || !payment.cvv) { toast.error('Please fill payment details'); return; } runFraudCheck(); }}
                  className="btn-primary flex items-center gap-2 flex-1"
                >
                  <Shield size={16} />
                  Run AI Fraud Check
                </button>
              </div>
            </div>
          )}

          {/* Step 2: AI Checking */}
          {step === 2 && (
            <div className="card p-8 animate-fade-in text-center">
              <div className="w-16 h-16 bg-indigo-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield size={28} className="text-indigo-400 animate-pulse" />
              </div>
              <h2 className="text-white font-bold text-xl mb-2">AI Fraud Detection Running</h2>
              <p className="text-gray-400 text-sm mb-6">Analyzing {items.reduce((s, i) => s + i.quantity, 0)} items, transaction patterns & risk signals...</p>
              <div className="flex justify-center">
                <Loader size={24} className="text-indigo-400 animate-spin" />
              </div>
              <div className="mt-6 space-y-2 text-left">
                {['Verifying shipping address...', 'Checking payment patterns...', 'Analyzing order history...', 'Computing risk score...'].map((t, i) => (
                  <div key={t} className="flex items-center gap-2 text-xs text-gray-400">
                    <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.3}s` }} />
                    {t}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Result + Confirm */}
          {step === 3 && fraudResult && (
            <div className="space-y-4 animate-fade-in">
              <FraudAlert result={fraudResult} />

              {fraudResult.isFlagged && fraudResult.score >= 80 ? (
                <div className="card p-5 border-red-500/30">
                  <div className="flex items-center gap-3 mb-3">
                    <AlertTriangle size={20} className="text-red-400" />
                    <h3 className="text-red-400 font-bold">Transaction Blocked</h3>
                  </div>
                  <p className="text-gray-400 text-sm mb-4">
                    Our AI has flagged this transaction as high risk. For your security, this order cannot be processed. Please contact support or try with different payment details.
                  </p>
                  <button onClick={() => { setStep(1); setFraudResult(null); }} className="btn-danger flex items-center gap-2">
                    Try Again
                  </button>
                </div>
              ) : (
                <div className="card p-5">
                  {fraudResult.isFlagged && (
                    <div className="alert-warning mb-4">
                      <AlertTriangle size={16} />
                      <span>Order flagged for manual review but can still be placed.</span>
                    </div>
                  )}
                  <h3 className="text-white font-bold mb-2">Place Your Order</h3>
                  <p className="text-gray-400 text-sm mb-4">
                    Total: <span className="text-white font-bold text-lg">${finalTotal.toFixed(2)}</span> · {items.reduce((s, i) => s + i.quantity, 0)} item(s)
                  </p>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={checking}
                    className="btn-primary flex items-center justify-center gap-2 w-full"
                  >
                    {checking
                      ? <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      : <><CheckCircle size={17} /> Place Order — ${finalTotal.toFixed(2)}</>
                    }
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Order summary sidebar */}
        <div className="card p-5 h-fit sticky top-20">
          <h3 className="text-white font-bold mb-4">Order Summary</h3>
          <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
            {items.map(item => (
              <div key={item.id} className="flex items-center gap-3">
                <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover bg-gray-800 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-gray-200 text-xs font-medium line-clamp-1">{item.name}</p>
                  <p className="text-gray-500 text-xs">×{item.quantity}</p>
                </div>
                <p className="text-gray-300 text-sm font-semibold flex-shrink-0">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 pt-3 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Subtotal</span>
              <span className="text-gray-200">${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Shipping</span>
              <span className={shipping2 === 0 ? 'text-emerald-400' : 'text-gray-200'}>
                {shipping2 === 0 ? 'FREE' : `$${shipping2.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Tax</span>
              <span className="text-gray-200">${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold border-t border-gray-800 pt-2">
              <span className="text-white">Total</span>
              <span className="text-white text-lg">${finalTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
