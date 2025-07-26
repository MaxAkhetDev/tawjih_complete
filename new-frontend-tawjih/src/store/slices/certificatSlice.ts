import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';

const mockCertificats = [
  {
    id: '1',
    etudiantId: '1',
    nom: 'Certificat TOEFL',
    type: 'Langue',
    score: '95/120',
    dateObtention: '2023-06-15',
    organisme: 'ETS',
    fichier: 'toefl_certificate.pdf',
    statut: 'Vérifié'
  },
  {
    id: '2',
    etudiantId: '1',
    nom: 'Certificat Cisco CCNA',
    type: 'Technique',
    score: 'Pass',
    dateObtention: '2023-03-20',
    organisme: 'Cisco',
    fichier: 'ccna_certificate.pdf',
    statut: 'En attente'
  }
];

export const fetchCertificats = createAsyncThunk('certificat/fetchAll', async () => {
  await mockApi.fetchAll('certificats');
  return mockCertificats;
});

export const createCertificat = createAsyncThunk('certificat/create', async (data) => {
  await mockApi.create('certificats', data);
  return { ...data, id: Date.now().toString(), statut: 'En attente' };
});

export const updateCertificat = createAsyncThunk('certificat/update', async ({ id, data }) => {
  await mockApi.update('certificats', id, data);
  return { ...data, id };
});

export const deleteCertificat = createAsyncThunk('certificat/delete', async (id) => {
  await mockApi.delete('certificats', id);
  return id;
});

const certificatSlice = createSlice({
  name: 'certificat',
  initialState: {
    items: mockCertificats,
    loading: false,
    error: null
  },
  reducers: {
    updateStatut: (state, action) => {
      const { id, statut } = action.payload;
      const certificat = state.items.find(item => item.id === id);
      if (certificat) {
        certificat.statut = statut;
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCertificats.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(createCertificat.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateCertificat.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(deleteCertificat.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
      });
  }
});

export const { updateStatut } = certificatSlice.actions;
export default certificatSlice.reducer;