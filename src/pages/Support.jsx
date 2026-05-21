import { useState } from 'react';
import { Mail, MessageCircle, FileText, ChevronDown, ChevronUp, Package, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import ParticleBackground from '../components/ParticleBackground';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';
import { selectUser } from '../store/authSlice';
import { addTicket } from '../store/supportSlice';

const FAQS = [
  {
    q: "How can I track my order?",
    a: "You can track your order by navigating to the 'My Orders' section from your account dashboard. You will see real-time updates and the current status of all your purchases."
  },
  {
    q: "How does the AI fraud detection work?",
    a: "Our system analyzes over 7 risk signals in real-time for every transaction—including email patterns, purchase value, and IP address. Any suspicious activity is flagged immediately to keep your account safe."
  },
  {
    q: "What forms of payment are accepted?",
    a: "We accept all major credit cards, PayPal, Apple Pay, and Google Pay. All transactions are securely encrypted and verified."
  },
  {
    q: "What is your return policy?",
    a: "We offer a 30-day money-back guarantee for most items. If you are unsatisfied with your purchase, you can easily initiate a return from your order history."
  }
];

const Support = () => {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all fields');
      return;
    }
    setLoading(true);
    // Mock API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    dispatch(addTicket({
      name: form.name,
      email: form.email,
      message: form.message,
      userId: user?.id || null,
    }));
    
    setLoading(false);
    toast.success('Your support ticket has been submitted!');
    setForm({ name: user?.name || '', email: user?.email || '', message: '' });
  };

  return (
    <div className="min-h-screen relative overflow-hidden py-12 px-4 sm:px-6 lg:px-8">
      <ParticleBackground count={15} />

      {/* Decorative blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 opacity-10 animate-float-slow"
          style={{ background: 'radial-gradient(circle, #f59e0b, transparent 70%)', filter: 'blur(60px)' }} />
        <div className="absolute top-1/2 -left-40 w-96 h-96 opacity-10 animate-float"
          style={{ background: 'radial-gradient(circle, #10b981, transparent 70%)', filter: 'blur(60px)', animationDelay: '2s' }} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        <div className="text-center mb-12 animate-fade-in-up">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-5"
            style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)', boxShadow: '0 0 30px rgba(251,191,36,0.2)' }}>
            <MessageCircle size={28} className="text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Help & <span className="text-amber-400">Support</span>
          </h1>
          <p className="text-stone-400 text-lg max-w-2xl mx-auto">
            Need assistance with an order, or have questions about our security? We're here to help you out.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16 animate-fade-in-up delay-100">
          <Link to="/orders" className="p-6 rounded-2xl transition-all duration-300 hover:-translate-y-2 group"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors"
              style={{ background: 'rgba(251,191,36,0.1)', color: '#fbbf24' }}>
              <Package size={24} />
            </div>
            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">Order Tracking</h3>
            <p className="text-stone-400 text-sm">Check the real-time status of your shipments and view pending verifications.</p>
          </Link>

          <div className="p-6 rounded-2xl transition-all duration-300 hover:-translate-y-2 group"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors"
              style={{ background: 'rgba(16,185,129,0.1)', color: '#10b981' }}>
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">Trust & Safety</h3>
            <p className="text-stone-400 text-sm">Learn more about how our platform protects your payment details from fraud.</p>
          </div>

          <div className="p-6 rounded-2xl transition-all duration-300 hover:-translate-y-2 group cursor-pointer"
            onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors"
              style={{ background: 'rgba(255,255,255,0.05)', color: '#e5e7eb' }}>
              <FileText size={24} />
            </div>
            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-white transition-colors">Submit Ticket</h3>
            <p className="text-stone-400 text-sm">Open a direct support ticket and our team will get back to you within 24 hours.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 animate-fade-in-up delay-200">
          
          {/* FAQ Section */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Zap className="text-amber-400" size={24} />
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {FAQS.map((faq, idx) => (
                <div key={idx} 
                  className="rounded-xl overflow-hidden transition-all duration-300"
                  style={{ 
                    background: openFaq === idx ? 'rgba(251,191,36,0.05)' : 'rgba(255,255,255,0.02)',
                    border: `1px solid ${openFaq === idx ? 'rgba(251,191,36,0.3)' : 'rgba(255,255,255,0.08)'}`
                  }}>
                  <button 
                    onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                    className="w-full flex items-center justify-between p-4 text-left focus:outline-none"
                  >
                    <span className={`font-semibold ${openFaq === idx ? 'text-amber-400' : 'text-stone-300'}`}>
                      {faq.q}
                    </span>
                    {openFaq === idx ? <ChevronUp size={18} className="text-amber-400" /> : <ChevronDown size={18} className="text-stone-500" />}
                  </button>
                  <div 
                    className={`px-4 pb-4 text-sm text-stone-400 transition-all duration-300 ${openFaq === idx ? 'block opacity-100' : 'hidden opacity-0'}`}
                  >
                    {faq.a}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Mail className="text-emerald-400" size={24} />
              Submit a Ticket
            </h2>
            <form onSubmit={handleSubmit} className="p-6 rounded-2xl"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-stone-400 text-xs font-semibold uppercase tracking-wider mb-2">Your Name</label>
                  <input
                    type="text"
                    value={form.name}
                    readOnly={!!user}
                    onChange={e => setForm({...form, name: e.target.value})}
                    placeholder="John Doe"
                    className="w-full rounded-xl px-4 py-3 text-stone-100 outline-none transition-colors"
                    style={{ background: user ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)' }}
                    onFocus={e => { if(!user) e.target.style.borderColor = 'rgba(251,191,36,0.5)' }}
                    onBlur={e => { if(!user) e.target.style.borderColor = 'rgba(255,255,255,0.1)' }}
                  />
                </div>
                
                <div>
                  <label className="block text-stone-400 text-xs font-semibold uppercase tracking-wider mb-2">Email Address</label>
                  <input
                    type="email"
                    value={form.email}
                    readOnly={!!user}
                    onChange={e => setForm({...form, email: e.target.value})}
                    placeholder="john@example.com"
                    className="w-full rounded-xl px-4 py-3 text-stone-100 outline-none transition-colors"
                    style={{ background: user ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)' }}
                    onFocus={e => { if(!user) e.target.style.borderColor = 'rgba(251,191,36,0.5)' }}
                    onBlur={e => { if(!user) e.target.style.borderColor = 'rgba(255,255,255,0.1)' }}
                  />
                </div>

                <div>
                  <label className="block text-stone-400 text-xs font-semibold uppercase tracking-wider mb-2">How can we help?</label>
                  <textarea
                    value={form.message}
                    onChange={e => setForm({...form, message: e.target.value})}
                    rows="4"
                    placeholder="Describe your issue with your order or account..."
                    className="w-full rounded-xl px-4 py-3 text-stone-100 outline-none transition-colors resize-none"
                    style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)' }}
                    onFocus={e => e.target.style.borderColor = 'rgba(251,191,36,0.5)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-xl font-bold text-stone-900 transition-all flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #f59e0b, #fbbf24)', boxShadow: '0 4px 15px rgba(251,191,36,0.25)' }}
                >
                  {loading ? (
                    <span className="w-5 h-5 border-2 border-stone-900/30 border-t-stone-900 rounded-full animate-spin" />
                  ) : (
                    "Send Message"
                  )}
                </button>
              </div>

            </form>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Support;
