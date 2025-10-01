import { configureStore } from '@reduxjs/toolkit';
import CombineReducers from './slices/CombineReducers';

const store = configureStore({
  reducer: CombineReducers,
  // الـ middleware الافتراضي بيشمل thunk اصلاً
  // لو عايز تضيف شيء معين، استخدم: middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(/* middleware */),
});

export default store;