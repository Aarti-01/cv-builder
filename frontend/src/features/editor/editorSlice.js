import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../api/axiosInstance";

export const fetchCvById = createAsyncThunk(
  "editor/fetchCvById",
  async (cvId, { rejectWithValue }) => {
    try {
      const res = await axios.get(`/api/cv/${cvId}`);
      return res.data.cv;
    } catch (err) {
      return rejectWithValue("Failed to load CV");
    }
  }
);

export const updateCv = createAsyncThunk(
  "editor/updateCv",
  async ({ cvId, data }, { rejectWithValue }) => {
    try {
      const res = await axios.put(`/api/cv/${cvId}`, data);
      return res.data.cv;
    } catch (err) {
      return rejectWithValue("Failed to save CV");
    }
  }
);


const editorSlice = createSlice({
  name: "editor",
  initialState: {
    cv: null,
    loading: false,
    saving: false,
    error: null
  },

  reducers: {

    updateBasicDetails: (state, action) => {
      if (!state.cv) return;
      state.cv.basicDetails = action.payload;
    },

    updateEducation: (state, action) => {
      if (!state.cv) return;
      state.cv.education = action.payload;
    },

    updateExperience: (state, action) => {
      if (!state.cv) return;
      state.cv.experience = action.payload;
    },

    updateProjects: (state, action) => {
      if (!state.cv) return;
      state.cv.projects = action.payload;
    },

    updateSkills: (state, action) => {
      if (!state.cv) return;
      state.cv.skills = action.payload;
    },

    updateSocialProfiles: (state, action) => {
      if (!state.cv) return;
      state.cv.socialProfiles = action.payload;
    },

    resetEditor: (state) => {
      state.cv = null;
      state.loading = false;
      state.saving = false;
      state.error = null;
    }
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchCvById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCvById.fulfilled, (state, action) => {
        state.loading = false;
        state.cv = action.payload;
      })
      .addCase(fetchCvById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(updateCv.pending, (state) => {
        state.saving = true;
      })
      .addCase(updateCv.fulfilled, (state, action) => {
        state.saving = false;
        state.cv = action.payload;
      })
      .addCase(updateCv.rejected, (state, action) => {
        state.saving = false;
        state.error = action.payload;
      });
  }
});

export const {
  updateBasicDetails,
  updateEducation,
  updateExperience,
  updateProjects,
  updateSkills,
  updateSocialProfiles,
  resetEditor
} = editorSlice.actions;

export default editorSlice.reducer;
