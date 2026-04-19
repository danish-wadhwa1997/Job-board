import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const favouriteSlice = createSlice({
  name: "favourites",
  initialState: { favouriteJobs: new Set<string>() },
  reducers: {
    toggleFavourites: (state, action: PayloadAction<string>) => {
      if (state.favouriteJobs.has(action.payload)) {
        state.favouriteJobs.delete(action.payload);
      } else {
        state.favouriteJobs.add(action.payload);
      }
    },
  },
});

export const { toggleFavourites } = favouriteSlice.actions;

export default favouriteSlice.reducer;
