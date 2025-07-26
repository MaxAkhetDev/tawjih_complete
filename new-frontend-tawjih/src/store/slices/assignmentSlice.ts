import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';

const mockAssignments = [
  {
    id: '1',
    etudiantId: '1',
    etudiantNom: 'Ahmed Bennani',
    employeId: '1',
    employeNom: 'Karim Alaoui',
    dateAssignation: '2024-01-15',
    statut: 'Actif'
  },
  {
    id: '2',
    etudiantId: '2',
    etudiantNom: 'Fatima Alami',
    employeId: '2',
    employeNom: 'Laila Benjelloun',
    dateAssignation: '2024-01-10',
    statut: 'Actif'
  },
  {
    id: '3',
    etudiantId: '3',
    etudiantNom: 'Youssef Idrissi',
    employeId: '1',
    employeNom: 'Karim Alaoui',
    dateAssignation: '2024-01-20',
    statut: 'Actif'
  }
];

export const fetchAssignments = createAsyncThunk('assignment/fetchAll', async () => {
  await mockApi.fetchAll('assignments');
  return mockAssignments;
});

export const createAssignment = createAsyncThunk('assignment/create', async (data) => {
  await mockApi.create('assignments', data);
  return { 
    ...data, 
    id: Date.now().toString(),
    dateAssignation: new Date().toISOString().split('T')[0],
    statut: 'Actif'
  };
});

export const updateAssignment = createAsyncThunk('assignment/update', async ({ id, data }) => {
  await mockApi.update('assignments', id, data);
  return { ...data, id };
});

const assignmentSlice = createSlice({
  name: 'assignment',
  initialState: {
    items: mockAssignments,
    loading: false,
    error: null
  },
  reducers: {
    reassignStudent: (state, action) => {
      const { etudiantId, newEmployeId, newEmployeNom } = action.payload;
      const assignment = state.items.find(item => item.etudiantId === etudiantId);
      if (assignment) {
        assignment.employeId = newEmployeId;
        assignment.employeNom = newEmployeNom;
        assignment.dateAssignation = new Date().toISOString().split('T')[0];
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAssignments.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(updateAssignment.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      });
  }
});

export const { reassignStudent } = assignmentSlice.actions;
export default assignmentSlice.reducer;