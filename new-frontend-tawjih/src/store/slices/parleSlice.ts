import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';

interface ParleData {
  id: string;
  etudiantId: string;
  langue: string;
  niveau: string;
  certificat: string;
  score: string;
}

const mockLangues = [
  {
    id: '1',
    etudiantId: '1',
    langue: 'Anglais',
    niveau: 'B2',
    certificat: 'TOEFL',
    score: '95/120'
  },
  {
    id: '2',
    etudiantId: '1',
    langue: 'Français',
    niveau: 'C1',
    certificat: 'DELF',
    score: '85/100'
  },
  {
    id: '3',
    etudiantId: '1',
    langue: 'Espagnol',
    niveau: 'A2',
    certificat: '',
    score: ''
  }
];

export const fetchLangues = createAsyncThunk('parle/fetchAll', async () => {
  await mockApi.fetchAll('langues');
  return mockLangues;
});

export const createLangue = createAsyncThunk('parle/create', async (data: ParleData) => {
  await mockApi.create('langues', data);
  return { ...data, id: Date.now().toString() };
});

export const updateLangue = createAsyncThunk('parle/update', async ({ id, data }: { id: string; data: ParleData }) => {
  await mockApi.update('langues', id, data);
  return { ...data, id };
});

export const deleteLangue = createAsyncThunk('parle/delete', async (id: string) => {
  await mockApi.delete('langues', id);
  return id;
});

const parleSlice = createSlice({
  name: 'parle',
  initialState: {
    items: mockLangues,
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLangues.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(createLangue.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateLangue.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(deleteLangue.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
      });
  }
});

export default parleSlice.reducer;