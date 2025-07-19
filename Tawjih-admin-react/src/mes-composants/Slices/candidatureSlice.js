import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "../axios"; // Assuming this is configured with the base URL (e.g., http://localhost:8000/api)

const initialState = {
  dbCandidatures: [],
  options: [],
  loading: false,
  error: null,
};

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8000/api";

// Thunk to fetch candidatures for a student
const getCandidatures = createAsyncThunk(
  "candidature/getCandidatures",
  async (etudiantId, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/candidatures/${etudiantId}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || error.message);
    }
  }
);

// Thunk to fetch available options
const getOptions = createAsyncThunk(
  "candidature/getOptions",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/options`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || error.message);
    }
  }
);

// Thunk to add a new candidature
const addCandidature = createAsyncThunk(
  "candidature/addCandidature",
  async (data, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/candidatures`, data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || error.message);
    }
  }
);

// Thunk to update a candidature's order
const updateCandidature = createAsyncThunk(
  "candidature/updateCandidature",
  async ({ id, ...updates }, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/candidatures/${id}`, updates);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || error.message);
    }
  }
);

// Thunk to delete a candidature
const deleteCandidature = createAsyncThunk(
  "candidature/deleteCandidature",
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_BASE_URL}/candidatures/${id}`);
      return { id }; // Return the deleted ID for state update
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || error.message);
    }
  }
);

const candidatureSlice = createSlice({
  name: "candidature",
  initialState,
  reducers: {
    viderListe: (state) => {
      state.dbCandidatures = [];
    },
  },
  extraReducers: (builder) => {
    // Get Candidatures
    builder
      .addCase(getCandidatures.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCandidatures.fulfilled, (state, action) => {
        state.loading = false;
        state.dbCandidatures = action.payload;
        state.error = null;
      })
      .addCase(getCandidatures.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Get Options
    builder
      .addCase(getOptions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getOptions.fulfilled, (state, action) => {
        state.loading = false;
        state.options = action.payload;
        state.error = null;
      })
      .addCase(getOptions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Add Candidature
    builder
      .addCase(addCandidature.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addCandidature.fulfilled, (state, action) => {
        state.loading = false;
        state.dbCandidatures.push(action.payload);
        state.error = null;
      })
      .addCase(addCandidature.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Update Candidature
    builder
      .addCase(updateCandidature.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCandidature.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.dbCandidatures.findIndex((c) => c.id === action.payload.id);
        if (index !== -1) {
          state.dbCandidatures[index] = action.payload;
        }
        state.error = null;
      })
      .addCase(updateCandidature.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // Delete Candidature
    builder
      .addCase(deleteCandidature.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteCandidature.fulfilled, (state, action) => {
        state.loading = false;
        state.dbCandidatures = state.dbCandidatures.filter((c) => c.id !== action.payload.id);
        // Reorder remaining candidatures
        state.dbCandidatures = state.dbCandidatures.map((c, index) => ({
          ...c,
          ordre_c: index + 1,
        }));
        state.error = null;
      })
      .addCase(deleteCandidature.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { viderListe } = candidatureSlice.actions;
export { getCandidatures, getOptions, addCandidature, updateCandidature, deleteCandidature };
export default candidatureSlice.reducer;