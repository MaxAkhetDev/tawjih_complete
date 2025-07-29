
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { pratiqueApi, Loisir } from '../../services/pratiqueApi';

export const fetchLoisirs = createAsyncThunk('pratique/fetchAll', async () => {
  return await pratiqueApi.fetchAll();
});

export const createLoisir = createAsyncThunk('pratique/create', async (data: Partial<Loisir>) => {
  return await pratiqueApi.create(data);
});

export const updateLoisir = createAsyncThunk('pratique/update', async ({ id, data }: { id: string; data: Partial<Loisir> }) => {
  return await pratiqueApi.update(id, data);
});

export const deleteLoisir = createAsyncThunk('pratique/delete', async (id: string) => {
  return await pratiqueApi.delete(id);
});


const pratiqueSlice = createSlice({
  name: 'pratique',
  initialState: {
    items: [] as Loisir[],
    loading: false,
    error: null as string | null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLoisirs.fulfilled, (state, action) => {
        state.items = action.payload as Loisir[];
        state.loading = false;
      })
      .addCase(createLoisir.fulfilled, (state, action) => {
        state.items.push(action.payload as Loisir);
      })
      .addCase(updateLoisir.fulfilled, (state, action) => {
        const index = state.items.findIndex((item: Loisir) => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload as Loisir;
        }
      })
      .addCase(deleteLoisir.fulfilled, (state, action) => {
        state.items = state.items.filter((item: Loisir) => item.id !== action.payload);
      });
  }
});

export default pratiqueSlice.reducer;