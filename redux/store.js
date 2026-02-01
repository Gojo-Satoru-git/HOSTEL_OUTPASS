import { configureStore } from '@reduxjs/toolkit';
import studentReducer from './Reducers/student';
import rcReducer from './Reducers/RC';

const store = configureStore({
  reducer: {
    student: studentReducer,
    rc: rcReducer,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false, // disables this warning in dev
    }),
});

export default store;