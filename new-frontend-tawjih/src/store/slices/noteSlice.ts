import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';

interface NoteData {
  id: string;
  etudiantId: string;
  matiere: string;
  note: number;
  coefficient: number;
  semestre: number;
  annee: number;
}

const mockNotes = [
  {
    id: '1',
    etudiantId: '1',
    matiere: 'Mathématiques',
    note: 16,
    coefficient: 9,
    semestre: 1,
    annee: 2022
  },
  {
    id: '2',
    etudiantId: '1',
    matiere: 'Physique-Chimie',
    note: 14,
    coefficient: 7,
    semestre: 1,
    annee: 2022
  },
  {
    id: '3',
    etudiantId: '1',
    matiere: 'Sciences Naturelles',
    note: 15,
    coefficient: 5,
    semestre: 1,
    annee: 2022
  }
];

export const fetchNotes = createAsyncThunk('note/fetchAll', async () => {
  await mockApi.fetchAll('notes');
  return mockNotes;
});

export const createNote = createAsyncThunk('note/create', async (data: NoteData) => {
  await mockApi.create('notes', data);
  return { ...data, id: Date.now().toString() };
});

export const updateNote = createAsyncThunk('note/update', async ({ id, data }: { id: string; data: NoteData }) => {
  await mockApi.update('notes', id, data);
  return { ...data, id };
});

export const deleteNote = createAsyncThunk('note/delete', async (id: string) => {
  await mockApi.delete('notes', id);
  return id;
});

const noteSlice = createSlice({
  name: 'note',
  initialState: {
    items: mockNotes,
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotes.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(createNote.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateNote.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(deleteNote.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
      });
  }
});

export default noteSlice.reducer;