import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';

const mockCandidatures = [
  {
    id: '1',
    etudiantId: '1',
    universiteId: '1',
    optionId: '1',
    statut: 'En attente',
    dateCreation: '2024-01-15',
    documents: ['CV', 'Lettre de motivation', 'Relevé de notes'],
    commentaire: 'Candidature prometteuse'
  },
  {
    id: '2',
    etudiantId: '1',
    universiteId: '2',
    optionId: '2',
    statut: 'Acceptée',
    dateCreation: '2024-01-10',
    documents: ['CV', 'Certificats'],
    commentaire: 'Excellente candidature'
  },
  {
    id: '3',
    etudiantId: '2',
    universiteId: '1',
    optionId: '3',
    statut: 'Refusée',
    dateCreation: '2024-01-20',
    documents: ['CV'],
    commentaire: 'Dossier incomplet'
  }
];

export const fetchCandidatures = createAsyncThunk('candidature/fetchAll', async () => {
  await mockApi.fetchAll('candidatures');
  return mockCandidatures;
});

export const createCandidature = createAsyncThunk('candidature/create', async (data) => {
  await mockApi.create('candidatures', data);
  return { 
    ...data, 
    id: Date.now().toString(),
    statut: 'En attente',
    dateCreation: new Date().toISOString().split('T')[0]
  };
});

export const updateCandidature = createAsyncThunk('candidature/update', async ({ id, data }) => {
  await mockApi.update('candidatures', id, data);
  return { ...data, id };
});

export const deleteCandidature = createAsyncThunk('candidature/delete', async (id) => {
  await mockApi.delete('candidatures', id);
  return id;
});

const candidatureSlice = createSlice({
  name: 'candidature',
  initialState: {
    items: mockCandidatures,
    loading: false,
    error: null,
    filters: {
      statut: '',
      universite: '',
      date: ''
    }
  },
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    updateStatut: (state, action) => {
      const { id, statut } = action.payload;
      const candidature = state.items.find(item => item.id === id);
      if (candidature) {
        candidature.statut = statut;
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCandidatures.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(createCandidature.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateCandidature.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(deleteCandidature.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
      });
  }
});

export const { setFilters, updateStatut } = candidatureSlice.actions;
export default candidatureSlice.reducer;