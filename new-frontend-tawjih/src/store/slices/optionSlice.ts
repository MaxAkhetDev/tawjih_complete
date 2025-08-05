import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { optionApi, Option } from '../../services/optionApi';
export const createOption = createAsyncThunk<Option, { ville_id: string; universite_id: string; branche_id: string }>(
  'option/create',
  async (data, { rejectWithValue }) => {
    try {
      return await optionApi.create(data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la création de l\'option');
    }
  }
);

export const updateOption = createAsyncThunk<Option, { id: string; data: { ville_id: string; universite_id: string; branche_id: string } }>(
  'option/update',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      return await optionApi.update(id, data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la mise à jour de l\'option');
    }
  }
);

export const deleteOption = createAsyncThunk<string, string>(
  'option/delete',
  async (id, { rejectWithValue }) => {
    try {
      await optionApi.delete(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la suppression de l\'option');
    }
  }
);

interface OptionState {
  items: Option[];
  currentOption: Option | null;
  loading: boolean;
  error: string | null;
}

export const fetchOptions = createAsyncThunk<Option[]>(
  'option/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await optionApi.fetchAll();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération des options');
    }
  }
);

export const fetchOptionById = createAsyncThunk<Option, string>(
  'option/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      return await optionApi.fetchById(id);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération de l\'option');
    }
  }
);


const initialState: OptionState = {
  items: [],
  currentOption: null,
  loading: false,
  error: null,
};

const optionSlice = createSlice({
  name: 'option',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearCurrentOption: (state) => {
      state.currentOption = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all options
      .addCase(fetchOptions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOptions.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchOptions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchOptionById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOptionById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentOption = action.payload;
      })
      .addCase(fetchOptionById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createOption.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createOption.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
      })
      .addCase(createOption.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(updateOption.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateOption.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
        if (state.currentOption?.id === action.payload.id) {
          state.currentOption = action.payload;
        }
      })
      .addCase(updateOption.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(deleteOption.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteOption.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter(item => item.id !== action.payload);
        if (state.currentOption?.id === action.payload) {
          state.currentOption = null;
        }
      })
      .addCase(deleteOption.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  }
});

export const { clearError, clearCurrentOption } = optionSlice.actions;
export default optionSlice.reducer;