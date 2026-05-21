import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Request interceptor — attach JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Response interceptor — handle 401
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

/* ───────── Auth ───────── */
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
};

/* ───────── Products ───────── */
export const productAPI = {
  getAll: (params) => api.get('/products', { params }),
  getById: (id) => api.get(`/products/${id}`),
  create: (data) => api.post('/products', data),
  update: (id, data) => api.put(`/products/${id}`, data),
  delete: (id) => api.delete(`/products/${id}`),
  getCategories: () => api.get('/products/categories'),
};

/* ───────── Orders ───────── */
export const orderAPI = {
  create: (data) => api.post('/orders', data),
  getMyOrders: () => api.get('/orders/my'),
  getById: (id) => api.get(`/orders/${id}`),
  getAll: (params) => api.get('/orders', { params }),
  updateStatus: (id, status) => api.put(`/orders/${id}/status`, { status }),
};

/* ───────── Reviews ───────── */
export const reviewAPI = {
  getByProduct: (productId) => api.get(`/reviews/${productId}`),
  create: (data) => api.post('/reviews', data),
  getAll: (params) => api.get('/reviews', { params }),
};

/* ───────── Fraud Detection (AI) ───────── */
export const fraudAPI = {
  checkOrder: (data) => api.post('/fraud/check-order', data),
  checkReview: (data) => api.post('/fraud/check-review', data),
  getFlaggedOrders: () => api.get('/fraud/flagged-orders'),
  getFlaggedReviews: () => api.get('/fraud/flagged-reviews'),
  getStats: () => api.get('/fraud/stats'),
};

/* ───────── Admin ───────── */
export const adminAPI = {
  getDashboardStats: () => api.get('/admin/stats'),
  getUsers: () => api.get('/admin/users'),
  updateUserRole: (id, role) => api.put(`/admin/users/${id}/role`, { role }),
  getSalesAnalytics: (period) => api.get(`/admin/analytics/sales?period=${period}`),
};

/* ───────────────────────────────────────────────────
   MOCK DATA — used when no backend is connected
   All simulation logic lives here.
   ─────────────────────────────────────────────────── */

export const MOCK_PRODUCTS = [
  { id: 1, name: 'Pro Wireless Headphones', category: 'Electronics', price: 149.99, originalPrice: 199.99, rating: 4.6, reviews: 1243, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop', stock: 45, description: 'Premium noise-cancelling wireless headphones with 30-hour battery life. Features Hi-Res Audio, multipoint connection, and ultra-comfortable ear cushions for all-day wear.', badge: 'Best Seller' },
  { id: 2, name: 'Mechanical Gaming Keyboard', category: 'Electronics', price: 89.99, originalPrice: 119.99, rating: 4.8, reviews: 876, image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=400&fit=crop', stock: 32, description: 'Full RGB mechanical keyboard with Cherry MX switches, N-key rollover, and detachable USB-C cable. Perfect for gaming and typing.', badge: 'Hot' },
  { id: 3, name: 'Smart 4K Webcam', category: 'Electronics', price: 199.99, originalPrice: 249.99, rating: 4.5, reviews: 543, image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=400&fit=crop', stock: 18, description: 'AI-powered 4K webcam with auto-framing, noise cancellation mic, HDR, and wide-angle lens. Ideal for streaming and video calls.', badge: 'New' },
  { id: 4, name: 'Ultrabook Pro Laptop', category: 'Electronics', price: 1299.99, originalPrice: 1499.99, rating: 4.7, reviews: 2104, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop', stock: 12, description: 'Ultra-thin 13.6" laptop with 12-core processor, 16GB RAM, 512GB SSD, and all-day battery. Weighs just 1.2kg.', badge: 'Premium' },
  { id: 5, name: 'Ergonomic Office Chair', category: 'Furniture', price: 349.99, originalPrice: 449.99, rating: 4.4, reviews: 678, image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop', stock: 25, description: 'Fully adjustable ergonomic chair with lumbar support, 4D armrests, breathable mesh back, and 5-year warranty.', badge: null },
  { id: 6, name: 'Standing Desk (Electric)', category: 'Furniture', price: 549.99, originalPrice: 699.99, rating: 4.6, reviews: 432, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop', stock: 8, description: '72" electric standing desk with 3-stage lifting system, memory presets, cable management tray, and anti-collision technology.', badge: 'Sale' },
  { id: 7, name: 'Minimalist Backpack', category: 'Fashion', price: 79.99, originalPrice: 99.99, rating: 4.3, reviews: 312, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop', stock: 60, description: 'Water-resistant 20L backpack with laptop compartment (up to 16"), hidden anti-theft pocket, and TSA lock compatibility.', badge: null },
  { id: 8, name: 'Smart Water Bottle', category: 'Sports', price: 45.99, originalPrice: 59.99, rating: 4.2, reviews: 189, image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop', stock: 100, description: 'LED hydration reminder smart bottle with temperature display, 24hr cold / 12hr hot insulation, and BPA-free stainless steel.', badge: null },
  { id: 9, name: 'Portable SSD 1TB', category: 'Electronics', price: 109.99, originalPrice: 139.99, rating: 4.9, reviews: 1567, image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=400&fit=crop', stock: 55, description: 'Pocket-sized 1TB SSD with USB 3.2 Gen2, 1050MB/s read speed, IP65 water/dust resistance, and shock-proof design.', badge: 'Top Rated' },
  { id: 10, name: 'Noise-Cancelling Earbuds', category: 'Electronics', price: 199.99, originalPrice: 249.99, rating: 4.7, reviews: 934, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop', stock: 40, description: 'True wireless earbuds with 3 ANC modes, 9hr + 27hr case battery, IPX4 water resistance, and multipoint Bluetooth 5.3.', badge: 'Editor\'s Choice' },
  { id: 11, name: 'Yoga Mat Premium', category: 'Sports', price: 59.99, originalPrice: 79.99, rating: 4.5, reviews: 267, image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop', stock: 75, description: '6mm thick eco-friendly TPE yoga mat with alignment lines, non-slip surface, and carry strap. For all yoga styles.', badge: null },
  { id: 12, name: 'Smart Home Hub', category: 'Electronics', price: 129.99, originalPrice: 159.99, rating: 4.4, reviews: 723, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop', stock: 30, description: 'Central smart home controller compatible with 10,000+ devices, Alexa/Google voice control, local processing, and energy monitoring.', badge: null },
];

export const MOCK_ORDERS = [
  { id: 'ORD-001', date: '2026-05-01', status: 'Delivered', total: 299.98, items: 2, fraudScore: 12, flagged: false },
  { id: 'ORD-002', date: '2026-05-03', status: 'Shipped', total: 149.99, items: 1, fraudScore: 28, flagged: false },
  { id: 'ORD-003', date: '2026-05-04', status: 'Pending', total: 899.97, items: 3, fraudScore: 78, flagged: true },
  { id: 'ORD-004', date: '2026-05-05', status: 'Processing', total: 45.99, items: 1, fraudScore: 15, flagged: false },
  { id: 'ORD-005', date: '2026-05-06', status: 'Pending', total: 1349.98, items: 2, fraudScore: 91, flagged: true },
];

export const MOCK_REVIEWS = [
  { id: 1, productId: 1, user: 'Sarah M.', avatar: 'SM', rating: 5, text: 'Absolutely love these headphones! The noise cancellation is incredible and battery life is exactly as advertised. Best purchase this year.', date: '2026-04-28', aiScore: 95, isGenuine: true, verified: true },
  { id: 2, productId: 1, user: 'John D.', avatar: 'JD', rating: 4, text: 'Great sound quality, comfortable for long sessions. Slight pressure on ears after 4+ hours but overall fantastic.', date: '2026-04-20', aiScore: 88, isGenuine: true, verified: true },
  { id: 3, productId: 1, user: 'XUser123', avatar: 'XU', rating: 5, text: 'BEST PRODUCT EVER!!! AMAZING!!! BUY NOW!!!', date: '2026-04-26', aiScore: 18, isGenuine: false, verified: false },
  { id: 4, productId: 1, user: 'Mike R.', avatar: 'MR', rating: 3, text: 'Good headphones but the mic quality is below average for calls. The sound profile is bass-heavy which might not suit everyone.', date: '2026-04-15', aiScore: 91, isGenuine: true, verified: true },
];

export const MOCK_SALES_DATA = [
  { month: 'Jan', revenue: 42000, orders: 312, fraud: 8 },
  { month: 'Feb', revenue: 58000, orders: 428, fraud: 12 },
  { month: 'Mar', revenue: 71000, orders: 531, fraud: 19 },
  { month: 'Apr', revenue: 65000, orders: 487, fraud: 14 },
  { month: 'May', revenue: 89000, orders: 671, fraud: 21 },
  { month: 'Jun', revenue: 95000, orders: 712, fraud: 17 },
  { month: 'Jul', revenue: 108000, orders: 843, fraud: 31 },
  { month: 'Aug', revenue: 97000, orders: 762, fraud: 24 },
  { month: 'Sep', revenue: 112000, orders: 891, fraud: 28 },
  { month: 'Oct', revenue: 127000, orders: 978, fraud: 35 },
  { month: 'Nov', revenue: 143000, orders: 1124, fraud: 42 },
  { month: 'Dec', revenue: 168000, orders: 1342, fraud: 38 },
];

/**
 * Simulated AI Fraud Detection Engine
 * Checks multiple risk signals to compute a 0-100 fraud score.
 */
export const simulateFraudCheck = (orderData) => {
  const signals = [];
  let score = 0;

  const { total, email, address, cardLast4, itemCount, isNewUser } = orderData;

  if (total > 1000) { score += 25; signals.push({ label: 'High-value order (>$1000)', risk: 'high' }); }
  else if (total > 500) { score += 12; signals.push({ label: 'Medium-value order (>$500)', risk: 'medium' }); }

  if (isNewUser) { score += 20; signals.push({ label: 'First-time buyer account', risk: 'medium' }); }

  if (itemCount > 5) { score += 15; signals.push({ label: 'Bulk item purchase', risk: 'medium' }); }

  const suspiciousEmails = ['temp', 'fake', 'test', 'xyz', '123'];
  if (suspiciousEmails.some(s => email?.toLowerCase().includes(s))) {
    score += 30; signals.push({ label: 'Suspicious email pattern', risk: 'high' });
  }

  if (!address || address.length < 10) { score += 15; signals.push({ label: 'Incomplete shipping address', risk: 'medium' }); }

  if (cardLast4 && ['0000', '1234', '9999'].includes(cardLast4)) {
    score += 35; signals.push({ label: 'Suspicious card number pattern', risk: 'high' });
  }

  if (Math.random() < 0.15) { score += 10; signals.push({ label: 'Unusual purchase time', risk: 'low' }); }

  score = Math.min(100, score);
  const isFlagged = score >= 60;

  return {
    score,
    isFlagged,
    riskLevel: score < 30 ? 'Low' : score < 60 ? 'Medium' : score >= 80 ? 'Critical' : 'High',
    signals,
    recommendation: isFlagged
      ? score >= 80 ? 'Block transaction immediately' : 'Manual review required'
      : 'Order appears safe to process',
  };
};

/**
 * AI Review Authenticity Scorer
 * Returns a 0-100 genuineness score.
 */
export const simulateReviewCheck = (reviewText, rating) => {
  let score = 70;
  const text = reviewText || '';

  const capsRatio = (text.match(/[A-Z]/g) || []).length / Math.max(text.length, 1);
  if (capsRatio > 0.4) score -= 25;

  const exclamations = (text.match(/!/g) || []).length;
  if (exclamations > 3) score -= 15;

  if (text.length < 15) score -= 30;
  else if (text.length > 100) score += 15;

  const spamWords = ['amazing', 'best ever', 'buy now', 'incredible deal'];
  if (spamWords.some(w => text.toLowerCase().includes(w))) score -= 20;

  if (text.split(' ').length > 20) score += 10;

  if (rating === 5 && text.length < 20) score -= 20;

  score = Math.max(0, Math.min(100, score + Math.floor(Math.random() * 10) - 5));
  return { score, isGenuine: score >= 50 };
};

export default api;
