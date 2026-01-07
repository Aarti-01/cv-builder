import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../api/axiosInstance";

export const registerUser = createAsyncThunk(
  "auth/register",
  async (data) => (await axios.post("/api/auth/register", data)).data
);

export const loginUser = createAsyncThunk(
  "auth/login",
  async (data) => (await axios.post("/api/auth/login", data)).data
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    loading: false,
    error: null,
    isRegistered: false
  },
  reducers: {
    logout: () => {
      localStorage.clear();
      return {
        user: null,
        loading: false,
        error: null,
        isRegistered: false
      };
    },

    loginWithToken: (state, action) => {
      localStorage.setItem("token", action.payload);
      state.user = { oauth: true };
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
        state.isRegistered = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(loginUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        localStorage.setItem("token", action.payload.token);
        state.user = action.payload.user;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

export const { logout, loginWithToken } = authSlice.actions;
export default authSlice.reducer;
