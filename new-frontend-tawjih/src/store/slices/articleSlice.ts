import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';

const mockArticles = [
  {
    id: '1',
    titre: 'Guide complet pour votre candidature universitaire',
    contenu: 'Les étapes essentielles pour une candidature réussie...',
    auteur: 'Équipe TAWJIH',
    datePublication: '2024-01-15',
    statut: 'Publié',
    categorie: 'Guide',
    image: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '2',
    titre: 'Les nouvelles formations disponibles en 2024',
    contenu: 'Découvrez les dernières formations ajoutées...',
    auteur: 'Dr. Amina Kadiri',
    datePublication: '2024-01-10',
    statut: 'Publié',
    categorie: 'Actualités',
    image: 'https://images.pexels.com/photos/1205651/pexels-photo-1205651.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '3',
    titre: 'Comment bien préparer son entretien d\'admission',
    contenu: 'Conseils pratiques pour réussir vos entretiens...',
    auteur: 'Prof. Hassan Benali',
    datePublication: '2024-01-05',
    statut: 'Brouillon',
    categorie: 'Conseils',
    image: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];

export const fetchArticles = createAsyncThunk('article/fetchAll', async () => {
  await mockApi.fetchAll('articles');
  return mockArticles;
});

export const createArticle = createAsyncThunk('article/create', async (data) => {
  await mockApi.create('articles', data);
  return { 
    ...data, 
    id: Date.now().toString(),
    datePublication: new Date().toISOString().split('T')[0],
    statut: 'Brouillon'
  };
});

export const updateArticle = createAsyncThunk('article/update', async ({ id, data }) => {
  await mockApi.update('articles', id, data);
  return { ...data, id };
});

export const deleteArticle = createAsyncThunk('article/delete', async (id) => {
  await mockApi.delete('articles', id);
  return id;
});

const articleSlice = createSlice({
  name: 'article',
  initialState: {
    items: mockArticles,
    loading: false,
    error: null
  },
  reducers: {
    updateStatut: (state, action) => {
      const { id, statut } = action.payload;
      const article = state.items.find(item => item.id === id);
      if (article) {
        article.statut = statut;
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchArticles.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(createArticle.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateArticle.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(deleteArticle.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
      });
  }
});

export const { updateStatut } = articleSlice.actions;
export default articleSlice.reducer;