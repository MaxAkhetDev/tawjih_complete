import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';

const mockOffres = [
  {
    id: '1',
    nom: 'Basique',
    prix: 299,
    duree: 1,
    fonctionnalites: [
      'Profil étudiant complet',
      '5 candidatures par mois',
      'Support par email',
      'Accès aux universités publiques'
    ],
    populaire: false
  },
  {
    id: '2',
    nom: 'Premium',
    prix: 499,
    duree: 1,
    fonctionnalites: [
      'Tout du plan Basique',
      'Candidatures illimitées',
      'Support prioritaire',
      'Accès aux universités privées',
      'Conseiller personnel',
      'Préparation aux entretiens'
    ],
    populaire: true
  },
  {
    id: '3',
    nom: 'VIP',
    prix: 799,
    duree: 1,
    fonctionnalites: [
      'Tout du plan Premium',
      'Assistance personnalisée 24/7',
      'Révision de dossier par expert',
      'Garantie acceptation',
      'Cours de préparation'
    ],
    populaire: false
  }
];

export const fetchOffres = createAsyncThunk('offre/fetchAll', async () => {
  await mockApi.fetchAll('offres');
  return mockOffres;
});

const offreSlice = createSlice({
  name: 'offre',
  initialState: {
    items: mockOffres,
    loading: false,
    error: null,
    selectedOffre: null
  },
  reducers: {
    selectOffre: (state, action) => {
      state.selectedOffre = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOffres.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      });
  }
});

export const { selectOffre } = offreSlice.actions;
export default offreSlice.reducer;