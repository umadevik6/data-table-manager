import { configureStore } from '@reduxjs/toolkit';
import tableReducer from './tableSlice'; // We'll create this next

export const store = configureStore({
  reducer: {
    table: tableReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
