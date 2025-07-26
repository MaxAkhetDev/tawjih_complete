import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';

interface UserData {
   id: string,
  nom: string;
  prenom: string;
  email: string;
  role: string;
  statut: string;
  dateCreation: string;
}

const mockUsers = [
  {
    id: '1',
    nom: 'Alaoui',
    prenom: 'Karim',
    email: 'karim.alaoui@company.com',
    role: 'employee',
    statut: 'Actif',
    dateCreation: '2023-06-15'
  },
  {
    id: '2',
    nom: 'Benjelloun',
    prenom: 'Laila',
    email: 'laila.benjelloun@company.com',
    role: 'secretaire',
    statut: 'Actif',
    dateCreation: '2023-05-20'
  },
  {
    id: '3',
    nom: 'Tazi',
    prenom: 'Omar',
    email: 'omar.tazi@company.com',
    role: 'admin',
    statut: 'Actif',
    dateCreation: '2023-01-10'
  }
];

export const fetchUsers = createAsyncThunk('user/fetchAll', async () => {
  await mockApi.fetchAll('users');
  return mockUsers;
});

export const createUser = createAsyncThunk('user/create', async (data:UserData) => {
  await mockApi.create('users', data);
  return { 
    ...data, 
    id: Date.now().toString(),
    dateCreation: new Date().toISOString().split('T')[0],
    statut: 'Actif'
  };
});

export const updateUser = createAsyncThunk('user/update', async ({ id, data } : { id: string; data: UserData }) => {
  await mockApi.update('users', id, data);
  return { ...data, id };
});

export const deleteUser = createAsyncThunk('user/delete', async (id: string) => {
  await mockApi.delete('users', id);
  return id;
});

const userSlice = createSlice({
  name: 'user',
  initialState: {
    items: mockUsers,
    loading: false,
    error: null
  },
  reducers: {
    updateStatut: (state, action) => {
      const { id, statut } = action.payload;
      const user = state.items.find(item => item.id === id);
      if (user) {
        user.statut = statut;
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
      });
  }
});

export const { updateStatut } = userSlice.actions;
export default userSlice.reducer;