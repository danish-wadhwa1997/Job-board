import { configureStore } from "@reduxjs/toolkit";
import jobSlice from "../reducers/job-slice";
import favouriteSlice from "../reducers/favourite-slice";

const store = configureStore({
  reducer: {
    jobs: jobSlice,
    favourites: favouriteSlice,
  },
  middleware:(getDefaultMiddleware)=> {
      return getDefaultMiddleware({ serializableCheck: false });
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
