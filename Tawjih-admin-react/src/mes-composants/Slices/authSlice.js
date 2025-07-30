import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import Axios from "../axios";

const initialState = {
  authUser: null,
  loading: false,
  error: null,
};

// === Register ===
const registerUser = createAsyncThunk("auth/registerUser", async (data, { rejectWithValue }) => {
  try {
    const res = await Axios.post("/api/register", data, {
      headers: { "Content-Type": "application/json" }
    });

    localStorage.setItem("token", res.data.token);
    return res.data.user;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Registration failed");
  }
});

// === Login ===
const loginUser = createAsyncThunk("auth/loginUser", async (data, { rejectWithValue }) => {
  try {
    const res = await Axios.post("/api/v1/login", data, {
      headers: { "Content-Type": "application/json" }
    });

    localStorage.setItem("token", res.data.token);
    return res.data.user;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || "Login failed");
  }
});

// === Logout ===
const logoutUser = createAsyncThunk("auth/logoutUser", async (_, { rejectWithValue }) => {
  try {
    const res = await Axios.post("/api/logout");
    // Si le backend répond 204 No Content, c'est un succès
    if (res.status === 204 || res.status === 200) {
      localStorage.removeItem("token");
      return true;
    }
    // Si jamais une autre réponse, on considère aussi comme succès
    localStorage.removeItem("token");
    return true;
  } catch (err) {
    // Si erreur Axios mais code 204, on considère comme succès
    if (err?.response?.status === 204) {
      localStorage.removeItem("token");
      return true;
    }
    return rejectWithValue("Logout failed");
  }
});

// === Fetch Authenticated User ===
const fetchUser = createAsyncThunk("auth/fetchUser", async (_, { rejectWithValue }) => {
  try {
    const res = await Axios.get("/api/user");
    return res.data;
  } catch (err) {
    return rejectWithValue("Not authenticated");
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuthState: (state) => {
      state.authUser = null;
      state.error = null;
      state.loading = false;
      localStorage.removeItem("token");
    }
  },
  extraReducers: (builder) => {
    builder
      // === REGISTER
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.authUser = action.payload;
        state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // === LOGIN
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.authUser = action.payload;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // === LOGOUT
      .addCase(logoutUser.fulfilled, (state) => {
        state.authUser = null;
        state.error = null;
        state.loading = false;
        localStorage.removeItem("token");
        // Redirection handled in component after dispatch
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.error = action.payload;
      })

      // === FETCH USER
      .addCase(fetchUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false;
        state.authUser = action.payload;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.loading = false;
        state.authUser = null;
        state.error = action.payload;
      });
  }
});

export const { clearAuthState } = authSlice.actions;
export { registerUser, loginUser, logoutUser, fetchUser };
export default authSlice.reducer;
