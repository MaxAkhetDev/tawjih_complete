
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { articleApi, Article } from '../../services/articleApi';

interface ArticleState {
  dbArticles: Article[];
  articleInfo: Article | null;
  loading: boolean;
  error: string | null;
}

const initialState: ArticleState = {
  dbArticles: [],
  articleInfo: null,
  loading: false,
  error: null,
};


export const getArticles = createAsyncThunk('article/getArticles', async (_, { rejectWithValue }) => {
  try {
    return await articleApi.fetchAll();
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des articles');
  }
});


// export const fetchPublishedArticles = createAsyncThunk('article/fetchPublished', async (_, { rejectWithValue }) => {
//   try {
//     return await articleApi.fetchPublished();
//   } catch (error: any) {
//     return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des articles publiés');
//   }
// });


export const getArticle = createAsyncThunk('article/getArticle', async (id: string, { rejectWithValue }) => {
  try {
    return await articleApi.fetchById(id);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement de l\'article');
  }
});


// export const fetchArticlesByCategorie = createAsyncThunk('article/fetchByCategorie', async (categorie: string, { rejectWithValue }) => {
//   try {
//     return await articleApi.fetchByCategorie(categorie);
//   } catch (error: any) {
//     return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des articles de la catégorie');
//   }
// });



export const addArticle = createAsyncThunk(
  'article/addArticle',
  async (
    data: Partial<Article & { image_principale?: File; documents?: File[] }>,
    { rejectWithValue }
  ) => {
    try {
      return await articleApi.create(data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la création');
    }
  }
);



export const updateArticle = createAsyncThunk(
  'article/updateArticle',
  async (
    { id, data }: { id: string; data: Partial<Article & { image_principale?: File; documents?: File[]; prevDocsKeep?: string[] }> },
    { rejectWithValue }
  ) => {
    try {
      return await articleApi.update(id, data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la modification');
    }
  }
);


export const deleteArticle = createAsyncThunk('article/deleteArticle', async (id: string, { rejectWithValue }) => {
  try {
    await articleApi.delete(id);
    return id;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la suppression');
  }
});

// export const publishArticle = createAsyncThunk('article/publish', async (id: string, { rejectWithValue }) => {
//   try {
//     return await articleApi.publish(id);
//   } catch (error: any) {
//     return rejectWithValue(error.response?.data?.message || 'Erreur lors de la publication');
//   }
// });

// export const archiveArticle = createAsyncThunk('article/archive', async (id: string, { rejectWithValue }) => {
//   try {
//     return await articleApi.archive(id);
//   } catch (error: any) {
//     return rejectWithValue(error.response?.data?.message || 'Erreur lors de l\'archivage');
//   }
// });

const articleSlice = createSlice({
  name: 'article',
  initialState,
  reducers: {
    viderListe: (state) => { state.dbArticles = []; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getArticles.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getArticles.fulfilled, (state, action) => {
        state.loading = false;
        state.dbArticles = action.payload;
        state.error = null;
      })
      .addCase(getArticles.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(getArticle.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getArticle.fulfilled, (state, action) => {
        state.loading = false;
        state.articleInfo = action.payload;
        state.error = null;
      })
      .addCase(getArticle.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(addArticle.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addArticle.fulfilled, (state, action) => {
        state.loading = false;
        state.dbArticles.push(action.payload);
        state.error = null;
      })
      .addCase(addArticle.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(updateArticle.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateArticle.fulfilled, (state, action) => {
        state.loading = false;
        const idx = state.dbArticles.findIndex(x => x.id === action.payload.id);
        if (idx !== -1) state.dbArticles[idx] = action.payload;
        if (state.articleInfo?.id === action.payload.id) state.articleInfo = action.payload;
        state.error = null;
      })
      .addCase(updateArticle.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(deleteArticle.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteArticle.fulfilled, (state, action) => {
        state.loading = false;
        state.dbArticles = state.dbArticles.filter(x => x.id !== action.payload);
        if (state.articleInfo?.id === action.payload) state.articleInfo = null;
        state.error = null;
      })
      .addCase(deleteArticle.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  }
});

export const { viderListe } = articleSlice.actions;
export default articleSlice.reducer;