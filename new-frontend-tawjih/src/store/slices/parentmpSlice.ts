import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';

interface ParentData {
  id: string;
  nom: string;
  prenom: string;
  profession: string;
  telephone: string;
  email: string;
  relation: string;
  etudiantId: string;
}

const mockParents = [
  {
    id: '1',
    nom: 'Bennani',
    prenom: 'Mohammed',
    profession: 'Ingénieur',
    telephone: '0612345678',
    email: 'mohammed.bennani@email.com',
    relation: 'Père',
    etudiantId: '1'
  },
  {
    id: '2',
    nom: 'Bennani',
    prenom: 'Aicha',
    profession: 'Professeure',
    telephone: '0687654321',
    email: 'aicha.bennani@email.com',
    relation: 'Mère',
    etudiantId: '1'
  }
];

export const fetchParents = createAsyncThunk('parentmp/fetchAll', async () => {
  await mockApi.fetchAll('parents');
  return mockParents;
});

export const createParent = createAsyncThunk('parentmp/create', async (data: ParentData) => {
  await mockApi.create('parents', data);
  return { ...data, id: Date.now().toString() };
});

export const updateParent = createAsyncThunk('parentmp/update', async ({ id, data }: { id: string; data: ParentData }) => {
  await mockApi.update('parents', id, data);
  return { ...data, id };
});

export const deleteParent = createAsyncThunk('parentmp/delete', async (id: string) => {
  await mockApi.delete('parents', id);
  return id;
});

const parentmpSlice = createSlice({
  name: 'parentmp',
  initialState: {
    items: mockParents,
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchParents.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(createParent.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateParent.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(deleteParent.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
      });
  }
});

export default parentmpSlice.reducer;