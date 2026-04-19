import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// code without caching
export const fetchJobs = createAsyncThunk("jobs/fetchJobs", async () => {
  try {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/posts"
    );
    return response.data;
  } catch (error) {
    console.error("Error while fetching jobs", error);
  }
});

//  fetching jobs with caching in local storage
export const fetchJobsWithCaching = createAsyncThunk("jobs/fetchJobs", async () => {
  try {
    const cachedData = localStorage.getItem("jobs");
    if (cachedData) return JSON.parse(cachedData);
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/posts"
    );
    localStorage.setItem("jobs", JSON.stringify(response.data));
    return response.data;
  } catch (error) {
    console.error("Error while fetching jobs cached", error);
  }
});

const jobSlice = createSlice({
  name: "jobs",
  initialState: { jobs: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchJobsWithCaching.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchJobsWithCaching.fulfilled, (state, action) => {
      state.loading = false;
      state.jobs = action.payload;
    });
    builder.addCase(fetchJobsWithCaching.rejected, (state) => {
      state.loading = false;
    });
  },
});

export default jobSlice.reducer;
