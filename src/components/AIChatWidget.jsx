import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Sparkles, ShoppingBag, Shield, Zap, Package } from 'lucide-react';
import { useSelector } from 'react-redux';
import { selectIsAdmin } from '../store/authSlice';

const SUGGESTIONS = [
  '🚚 Track my pending order',
  '🔍 Find me headphones under $200',
  '🛡️ How does AI fraud protection work?',
  '📦 What are the best sellers?',
  '🎁 Any deals on electronics?',
];

const BOT_RESPONSES = {
  default: [
    "Great question! The NexaShop platform ensures every transaction is analyzed in real-time for fraud. Is there a specific product I can help you find?",
    "I'm here to help! NexaShop uses advanced AI to verify reviews and protect against fraud. What can I assist you with today?",
    "Thanks for reaching out! Whether you're looking for product recommendations or have questions about the platform's security features, I've got you covered!",
  ],
  headphones: "We have some amazing headphones! 🎧 Our **Pro Wireless Headphones** ($149.99) are our best seller with 4.6 stars. We also carry **Noise-Cancelling Earbuds** ($199.99) with Editor's Choice badge. Both feature AI-verified reviews!",
  fraud: "The fraud detection engine analyzes every order in real-time across 7+ risk signals — including purchase value, email patterns, shipping addresses, and more. Orders scoring above 60/100 risk are flagged for review. Your safety is our top priority! 🛡️",
  bestsellers: "🔥 Our top products right now:\n1. **Portable SSD 1TB** - 4.9★ (1.5k reviews)\n2. **Mechanical Gaming Keyboard** - 4.8★\n3. **Ultrabook Pro Laptop** - 4.7★\n\nAll AI-fraud-protected and verified!",
  deals: "💥 Great deals this week:\n• **Ultrabook Pro** — 13% OFF (save $200)\n• **Standing Desk** — 21% OFF (save $150)\n• **Noise-Cancelling Earbuds** — 20% OFF\n\nUse code **NEXA10** for an extra 10% off!",
  promo: "🎁 Here are our active promo codes:\n• **NEXA10** — 10% off your order\n• **SAVE20** — $20 off orders over $100\n• **FREESHIP** — Free shipping on any order\n\nEnter them at checkout!",
  order: "You can track your order status by visiting the **My Orders** page. If your order is marked as 'Pending', the system is currently verifying the transaction for your security. This usually takes less than 2 minutes! 🚚",
  support: "If you need human assistance with an order, refund, or account issue, you can reach our 24/7 support team at support@nexashop.com or use the 'Help' section in your dashboard. 💬",
};

const getResponse = (msg) => {
  const m = msg.toLowerCase();
  if (m.includes('order') || m.includes('track') || m.includes('pending') || m.includes('status')) return BOT_RESPONSES.order;
  if (m.includes('support') || m.includes('help') || m.includes('human') || m.includes('contact')) return BOT_RESPONSES.support;
  if (m.includes('headphone') || m.includes('earbud') || m.includes('audio')) return BOT_RESPONSES.headphones;
  if (m.includes('fraud') || m.includes('secure') || m.includes('safe') || m.includes('ai')) return BOT_RESPONSES.fraud;
  if (m.includes('best') || m.includes('popular') || m.includes('top')) return BOT_RESPONSES.bestsellers;
  if (m.includes('deal') || m.includes('discount') || m.includes('sale') || m.includes('cheap')) return BOT_RESPONSES.deals;
  if (m.includes('promo') || m.includes('code') || m.includes('coupon')) return BOT_RESPONSES.promo;
  return BOT_RESPONSES.default[Math.floor(Math.random() * BOT_RESPONSES.default.length)];
};

const Message = ({ msg }) => (
  <div className={`flex gap-2 ${msg.from === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
    {msg.from === 'bot' && (
      <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-1"
        style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>
        <Bot size={13} className="text-white" />
      </div>
    )}
    <div
      className="max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed"
      style={msg.from === 'user' ? {
        background: 'linear-gradient(135deg, #f59e0b, #d97706)',
        color: '#0c0a08',
        borderBottomRightRadius: '4px',
      } : {
        background: 'rgba(255,255,255,0.06)',
        border: '1px solid rgba(255,255,255,0.08)',
        color: '#e5e7eb',
        borderBottomLeftRadius: '4px',
        whiteSpace: 'pre-line',
      }}
    >
      {msg.text}
    </div>
  </div>
);

const AIChatWidget = () => {
  const [open, setOpen] = useState(false);
  const isAdmin = useSelector(selectIsAdmin);
  const [messages, setMessages] = useState([
    { id: 0, from: 'bot', text: "Hey there! 👋 I'm Nexa, your shopping assistant. I can help you find products, answer questions about fraud protection, and more. What can I help you with?" }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [unread, setUnread] = useState(0);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  useEffect(() => {
    if (open) {
      setUnread(0);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  const sendMessage = async (text) => {
    if (!text.trim()) return;
    const userMsg = { id: Date.now(), from: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    await new Promise(r => setTimeout(r, 800 + Math.random() * 700));

    const response = getResponse(text);
    setTyping(false);
    setMessages(prev => [...prev, { id: Date.now() + 1, from: 'bot', text: response }]);
    if (!open) setUnread(u => u + 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  if (isAdmin) return null;

  return (
    <>
      {/* Chat panel */}
      {open && (
        <div
          className="fixed bottom-24 right-6 w-[340px] sm:w-[380px] z-[150] flex flex-col animate-fade-in-up"
          style={{
            height: '520px',
            background: 'linear-gradient(135deg, rgba(10,8,28,0.98), rgba(15,12,38,0.98))',
            border: '1px solid rgba(251,191,36,0.25)',
            borderRadius: '24px',
            boxShadow: '0 25px 80px rgba(0,0,0,0.6), 0 0 40px rgba(251,191,36,0.1)',
            backdropFilter: 'blur(20px)',
          }}
        >
          {/* Header */}
          <div className="flex items-center gap-3 p-4 border-b" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center relative"
              style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)', boxShadow: '0 0 20px rgba(251,191,36,0.35)' }}>
              <Sparkles size={16} className="text-white" />
              <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 animate-pulse" style={{ borderColor: '#0c0a08' }} />
            </div>
            <div className="flex-1">
              <p className="text-white font-bold text-sm">Nexa AI Assistant</p>
              <p className="text-emerald-400 text-xs flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse inline-block" />
                Online · Always here to help
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-white transition-all hover:rotate-90 duration-200"
              style={{ background: 'rgba(255,255,255,0.04)' }}
            >
              <X size={15} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-hide">
            {messages.map(msg => (
              <Message key={msg.id} msg={msg} />
            ))}
            {typing && (
              <div className="flex gap-2">
                <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>
                  <Bot size={13} className="text-white" />
                </div>
                <div className="px-4 py-3 rounded-2xl" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <div className="flex gap-1 items-center h-4">
                    {[0, 1, 2].map(i => (
                      <div key={i} className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce"
                        style={{ animationDelay: `${i * 150}ms` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Suggestions */}
          {messages.length <= 1 && (
            <div className="px-4 pb-2 flex flex-wrap gap-1.5">
              {SUGGESTIONS.map(s => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className="text-xs px-3 py-1.5 rounded-full text-amber-300 hover:text-white transition-all duration-200 hover:scale-105"
                  style={{ background: 'rgba(251,191,36,0.08)', border: '1px solid rgba(251,191,36,0.22)' }}
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Quick action pills */}
          <div className="px-4 pb-2 flex gap-2 overflow-x-auto scrollbar-hide">
            {[
              { icon: Package, label: 'Track Order', q: 'Where is my pending order?' },
              { icon: ShoppingBag, label: 'Best Sellers', q: 'What are the best sellers?' },
              { icon: Shield, label: 'Fraud Info', q: 'How does AI fraud protection work?' },
              { icon: Zap, label: 'Promo Codes', q: 'Any promo codes available?' },
            ].map(({ icon: Icon, label, q }) => (
              <button
                key={label}
                onClick={() => sendMessage(q)}
                className="flex-shrink-0 flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full transition-all"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: 'var(--text-secondary)' }}
              >
                <Icon size={11} />
                {label}
              </button>
            ))}
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-3 border-t" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="flex-1 px-4 py-2.5 rounded-xl text-sm text-white placeholder-gray-600 outline-none transition-all"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
                onFocus={e => e.target.style.borderColor = 'rgba(251,191,36,0.4)'}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-200 disabled:opacity-40 hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)', boxShadow: '0 4px 15px rgba(251,191,36,0.35)' }}
              >
                <Send size={14} className="text-white" />
              </button>
            </div>
          </form>
        </div>
      )}

      {/* FAB trigger */}
      <button
        onClick={() => setOpen(o => !o)}
        className="fixed bottom-6 right-6 w-14 h-14 flex items-center justify-center rounded-2xl z-[150] transition-all duration-300 hover:scale-110 active:scale-95"
        style={{
          background: open
            ? 'linear-gradient(135deg, #d97706, #b45309)'
            : 'linear-gradient(135deg, #f59e0b, #d97706)',
          boxShadow: '0 8px 30px rgba(251,191,36,0.45), 0 0 0 1px rgba(251,191,36,0.25)',
        }}
        title="Chat with AI Assistant"
      >
        {open ? (
          <X size={20} className="text-white" />
        ) : (
          <>
            <MessageCircle size={22} className="text-white" />
            {unread > 0 && (
              <span
                className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-bounce-in"
                style={{ background: '#ef4444' }}
              >
                {unread}
              </span>
            )}
          </>
        )}
      </button>
    </>
  );
};

export default AIChatWidget;
