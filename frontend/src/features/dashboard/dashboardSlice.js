import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../api/axiosInstance";

export const fetchMyCvs = createAsyncThunk(
  "dashboard/fetchMyCvs",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get("/api/cv");
      return res.data.cvs;
    } catch (err) {
      return rejectWithValue("Failed to fetch CVs");
    }
  }
);

export const deleteCv = createAsyncThunk(
  "dashboard/deleteCv",
  async (cvId, { rejectWithValue }) => {
    try {
      await axios.delete(`/api/cv/${cvId}`);
      return cvId;
    } catch (err) {
      return rejectWithValue("Failed to delete CV");
    }
  }
);

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState: {
    cvs: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyCvs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMyCvs.fulfilled, (state, action) => {
        state.loading = false;
        state.cvs = action.payload;
      })
      .addCase(fetchMyCvs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(deleteCv.fulfilled, (state, action) => {
        state.cvs = state.cvs.filter(
          (cv) => cv._id !== action.payload
        );
      });
  }
});

export default dashboardSlice.reducer;
