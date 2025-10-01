import { combineReducers } from 'redux';
import authReducer from './authSlice';
import productReducer from './productSlice';
import wishlistReducer from './wishlistSlice';
import cartReducer from './cartSlice';  
import orderReducer from './orderSlice'; // استيراد الريديوسر الخاص بالطلبات
const CombineReducers = combineReducers({
  auth: authReducer,
  product : productReducer,
  wishlist : wishlistReducer,
  cart : cartReducer,
  orders : orderReducer, // إضافة الريديوسر الخاص بالطلبات
});

export default CombineReducers;