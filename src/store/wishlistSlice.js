import { createSlice } from '@reduxjs/toolkit';

const load = () => {
  try {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  } catch { return []; }
};

const save = (items) => localStorage.setItem('wishlist', JSON.stringify(items));

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: { items: load() },
  reducers: {
    toggleWishlist: (state, { payload }) => {
      const idx = state.items.findIndex(i => i.id === payload.id);
      if (idx >= 0) {
        state.items.splice(idx, 1);
      } else {
        state.items.push(payload);
      }
      save(state.items);
    },
    removeFromWishlist: (state, { payload }) => {
      state.items = state.items.filter(i => i.id !== payload);
      save(state.items);
    },
  },
});

export const selectWishlistItems = (state) => state.wishlist.items;
export const selectIsWishlisted = (id) => (state) =>
  state.wishlist.items.some(i => i.id === id);

export const { toggleWishlist, removeFromWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
