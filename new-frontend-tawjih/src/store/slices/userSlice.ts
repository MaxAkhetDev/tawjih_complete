import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { userApi, User } from '../../services/userApi';

export const fetchUsers = createAsyncThunk('user/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await userApi.fetchAll();
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des utilisateurs');
  }
});

export const createUser = createAsyncThunk('user/create', async (data: Partial<User>, { rejectWithValue }) => {
  try {
    return await userApi.create(data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la création');
  }
});

export const updateUser = createAsyncThunk('user/update', async ({ id, data }: { id: string; data: Partial<User> }, { rejectWithValue }) => {
  try {
    return await userApi.update(id, data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la modification');
  }
});
// Alias for compatibility with imports expecting updateStatut
export { updateUser as updateStatut };

export const deleteUser = createAsyncThunk('user/delete', async (id: string, { rejectWithValue }) => {
  try {
    return await userApi.delete(id);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la suppression');
  }
});

const userSlice = createSlice({
  name: 'user',
  initialState: {
    items: [] as User[],
    loading: false,
    error: null as string | null,
    currentUser: null as User | null
  },
  reducers: {
    setCurrentUser: (state, action) => {
      state.currentUser = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.items = action.payload as User[];
        state.loading = false;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.items.push(action.payload as User);
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        const updatedUser = action.payload as User;
        const index = state.items.findIndex(item => item.id === updatedUser.id);
        if (index !== -1) {
          state.items[index] = updatedUser;
        }
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
      });
  }
});

export const { setCurrentUser } = userSlice.actions;
export default userSlice.reducer;