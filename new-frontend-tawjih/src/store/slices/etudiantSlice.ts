import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';

const mockEtudiants = [
  {
    id: '1',
    nom: 'Bennani',
    prenom: 'Ahmed',
    email: 'ahmed.bennani@email.com',
    telephone: '0612345678',
    dateNaissance: '2000-05-15',
    cin: 'AB123456',
    ville: 'Casablanca',
    profileCompletion: 75
  },
  {
    id: '2',
    nom: 'Alami',
    prenom: 'Fatima',
    email: 'fatima.alami@email.com',
    telephone: '0687654321',
    dateNaissance: '1999-12-03',
    cin: 'CD789012',
    ville: 'Rabat',
    profileCompletion: 60
  },
  {
    id: '3',
    nom: 'Idrissi',
    prenom: 'Youssef',
    email: 'youssef.idrissi@email.com',
    telephone: '0634567890',
    dateNaissance: '2001-08-22',
    cin: 'EF345678',
    ville: 'Marrakech',
    profileCompletion: 90
  }
];

export const fetchEtudiants = createAsyncThunk('etudiant/fetchAll', async () => {
  const response = await mockApi.fetchAll('etudiants');
  return mockEtudiants;
});

export const createEtudiant = createAsyncThunk('etudiant/create', async (data) => {
  const response = await mockApi.create('etudiants', data);
  return { ...data, id: Date.now().toString() };
});

export const updateEtudiant = createAsyncThunk('etudiant/update', async ({ id, data }) => {
  const response = await mockApi.update('etudiants', id, data);
  return { ...data, id };
});

export const deleteEtudiant = createAsyncThunk('etudiant/delete', async (id) => {
  await mockApi.delete('etudiants', id);
  return id;
});

const etudiantSlice = createSlice({
  name: 'etudiant',
  initialState: {
    items: mockEtudiants,
    loading: false,
    error: null,
    currentEtudiant: null
  },
  reducers: {
    setCurrentEtudiant: (state, action) => {
      state.currentEtudiant = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEtudiants.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(createEtudiant.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateEtudiant.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(deleteEtudiant.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
      });
  }
});

export const { setCurrentEtudiant } = etudiantSlice.actions;
export default etudiantSlice.reducer;