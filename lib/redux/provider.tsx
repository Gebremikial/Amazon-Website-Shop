'use client';

import { ReactNode, useEffect } from 'react';
import { Provider } from 'react-redux';
import { store, hydrateStore } from './store';

export default function ReduxProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    hydrateStore();
  }, []);

  return (
    <Provider store={store}>
      {children}
    </Provider>
  );
}
