import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './slices/cartSlice';
import authReducer from './slices/authSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Persist state to localStorage
if (typeof window !== 'undefined') {
  store.subscribe(() => {
    const state = store.getState();
    localStorage.setItem('reduxState', JSON.stringify({
      cart: state.cart,
      auth: state.auth,
    }));
  });
}

// Hydrate state from localStorage on app start
export const hydrateStore = () => {
  if (typeof window !== 'undefined') {
    const savedState = localStorage.getItem('reduxState');
    if (savedState) {
      try {
        const { cart, auth } = JSON.parse(savedState);
        if (cart) store.dispatch({ type: 'cart/initializeCart', payload: cart });
        if (auth) store.dispatch({ type: 'auth/initializeAuth', payload: auth });
      } catch (error) {
        console.error('Failed to hydrate store:', error);
      }
    }
  }
};
