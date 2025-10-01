import { createSlice } from "@reduxjs/toolkit";

// دالة تجيب الـ token من localStorage
const getUserToken = () => {
  try {
    return localStorage.getItem("token"); // أو userId لو عندك
  } catch {
    return null;
  }
};

// دالة تحميل wishlist الخاصة باليوزر
const loadWishlist = () => {
  const token = getUserToken();
  if (!token) return []; // لو مفيش يوزر
  try {
    const saved = localStorage.getItem(`wishlist_${token}`);
    return saved ? JSON.parse(saved) : [];
  } catch (err) {
    console.error("Failed to load wishlist:", err);
    return [];
  }
};

// دالة حفظ wishlist
const saveWishlist = (items) => {
  const token = getUserToken();
  if (!token) return; // متسجلش حاجة لو مفيش يوزر
  try {
    localStorage.setItem(`wishlist_${token}`, JSON.stringify(items));
  } catch (err) {
    console.error("Failed to save wishlist:", err);
  }
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: {
    items: loadWishlist(), // كل يوزر ليه items خاصة بيه
    loading: false,
    error: null,
  },
  reducers: {
    addToWishlist: (state, action) => {
      const product = action.payload;
      if (!state.items.find((item) => item._id === product._id)) {
        state.items.push(product);
        saveWishlist(state.items);
      }
    },
    removeFromWishlist: (state, action) => {
      const productId = action.payload;
      state.items = state.items.filter((item) => item._id !== productId);
      saveWishlist(state.items);
    },
    clearWishlist: (state) => {
      state.items = [];
      saveWishlist(state.items);
    },
    reloadWishlist: (state) => {
      state.items = loadWishlist();
    },
  },
});

export const {
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
  reloadWishlist,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;
