import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import { noteApi, Note, CreateNoteDto, UpdateNoteDto } from '../../services/noteApi';


// State pour la gestion des notes
interface NoteState {
  items: Note[];
  loading: boolean;
  error: string | null;
  currentNote: Note | null;
  studentNotes: { [key: string]: Note[] };
}


const initialState: NoteState = {
  items: [],
  loading: false,
  error: null,
  currentNote: null,
  studentNotes: {}
};


// Récupérer toutes les notes
export const fetchNotes = createAsyncThunk('note/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await noteApi.fetchAll();
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des notes');
  }
});


// Récupérer les notes d'un étudiant
export const fetchNotesByEtudiant = createAsyncThunk('note/fetchByEtudiant', async (etudiantId: string, { rejectWithValue }) => {
  try {
    return await noteApi.fetchByEtudiant(etudiantId);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || "Erreur lors du chargement des notes de l'étudiant");
  }
});


// Créer une note (utiliser un DTO explicite)
export const createNote = createAsyncThunk('note/create', async (data: CreateNoteDto, { rejectWithValue }) => {
  try {
    return await noteApi.create(data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la création');
  }
});


// Mettre à jour une note (utiliser un DTO explicite)
export const updateNote = createAsyncThunk('note/update', async ({ id, data }: { id: string, data: UpdateNoteDto }, { rejectWithValue }) => {
  try {
    return await noteApi.update(id, data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la modification');
  }
});


// Supprimer une note
export const deleteNote = createAsyncThunk('note/delete', async (id: string, { rejectWithValue }) => {
  try {
    await noteApi.delete(id);
    return id;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la suppression');
  }
});


// Récupérer une note par son ID
export const fetchNoteById = createAsyncThunk('note/fetchById', async (id: string, { rejectWithValue }) => {
  try {
    return await noteApi.fetchById(id);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement de la note');
  }
});


const noteSlice = createSlice({
  name: 'note',
  initialState,
  reducers: {
    setCurrentNote: (state, action) => {
      state.currentNote = action.payload;
    },
    clearCurrentNote: (state) => {
      state.currentNote = null;
    },
    clearError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Récupérer toutes les notes
      .addCase(fetchNotes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNotes.fulfilled, (state, action) => {
        state.items = action.payload as Note[];
        state.loading = false;
      })
      .addCase(fetchNotes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Récupérer les notes d'un étudiant
      .addCase(fetchNotesByEtudiant.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNotesByEtudiant.fulfilled, (state, action) => {
        const etudiantId = action.meta.arg as string;
        state.studentNotes[etudiantId] = action.payload as Note[];
        state.loading = false;
      })
      .addCase(fetchNotesByEtudiant.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Créer une note
      .addCase(createNote.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createNote.fulfilled, (state, action) => {
        const newNote = action.payload as Note;
        state.items.push(newNote);
        state.loading = false;
      })
      .addCase(createNote.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Mettre à jour une note
      .addCase(updateNote.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateNote.fulfilled, (state, action) => {
        const updatedNote = action.payload as Note;
        const index = state.items.findIndex(item => item.id === updatedNote.id);
        if (index !== -1) {
          state.items[index] = updatedNote;
        }
        if (state.currentNote?.id === updatedNote.id) {
          state.currentNote = updatedNote;
        }
        state.loading = false;
      })
      .addCase(updateNote.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Supprimer une note
      .addCase(deleteNote.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteNote.fulfilled, (state, action) => {
        const deletedId = action.payload as string;
        state.items = state.items.filter(item => item.id !== deletedId);
        if (state.currentNote?.id === deletedId) {
          state.currentNote = null;
        }
        // Retirer la note supprimée des notes d'étudiant
        Object.keys(state.studentNotes).forEach(etudiantId => {
          state.studentNotes[etudiantId] = state.studentNotes[etudiantId].filter(note => note.id !== deletedId);
        });
        state.loading = false;
      })
      .addCase(deleteNote.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Récupérer une note par ID
      .addCase(fetchNoteById.fulfilled, (state, action) => {
        state.currentNote = action.payload as Note;
      })
      .addCase(fetchNoteById.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  }
});

export const { setCurrentNote, clearCurrentNote, clearError } = noteSlice.actions;
export default noteSlice.reducer;
