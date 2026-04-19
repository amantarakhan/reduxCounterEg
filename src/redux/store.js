import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './counterSlice';

export const store = configureStore({  // define the store with the reducer we have -> the conter one 
  reducer: {
    counter: counterReducer,
  },
});
