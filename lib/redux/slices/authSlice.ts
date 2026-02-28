import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Order {
  id: string;
  date: string;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  items: {
    id: string;
    title: string;
    quantity: number;
    price: number;
    image: string;
  }[];
  shippingAddress: {
    firstName: string;
    lastName: string;
    email: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  orders: Order[];
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  orders: [],
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Initialize auth from localStorage
    initializeAuth: (state, action: PayloadAction<AuthState>) => {
      return action.payload;
    },

    // Login user
    login: (state, action: PayloadAction<User>) => {
      state.isAuthenticated = true;
      state.user = action.payload;
    },

    // Logout user
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.orders = [];
    },

    // Update user profile
    updateProfile: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },

    // Add order
    addOrder: (state, action: PayloadAction<Order>) => {
      state.orders.unshift(action.payload);
    },

    // Update order status
    updateOrderStatus: (state, action: PayloadAction<{ orderId: string; status: Order['status'] }>) => {
      const order = state.orders.find(o => o.id === action.payload.orderId);
      if (order) {
        order.status = action.payload.status;
      }
    },
  },
});

export const { initializeAuth, login, logout, updateProfile, addOrder, updateOrderStatus } = authSlice.actions;
export default authSlice.reducer;
