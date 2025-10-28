import { configureStore } from '@reduxjs/toolkit';
import { profileSlice } from '../Slices/profileSlice';

export const store = configureStore({
  reducer: {
    profile: profileSlice.reducer,
  },
});

// Types for the RootState and Dispatch
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;``