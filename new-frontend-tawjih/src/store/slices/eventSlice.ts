import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';

interface EventData {
  id: string;
  titre: string;
  description: string;
  dateDebut: string;
  dateFin: string;
  type: string;
  lieu: string;
  statut: string;
  etudiantId: string;
}

const mockEvents = [
  {
    id: '1',
    titre: 'Entretien Université Mohammed V',
    description: 'Entretien pour la candidature en médecine',
    dateDebut: '2024-02-15T10:00:00',
    dateFin: '2024-02-15T11:00:00',
    type: 'Entretien',
    lieu: 'Campus Agdal, Rabat',
    statut: 'Confirmé',
    etudiantId: '1'
  },
  {
    id: '2',
    titre: 'Salon des universités',
    description: 'Journée portes ouvertes des universités marocaines',
    dateDebut: '2024-03-01T09:00:00',
    dateFin: '2024-03-01T17:00:00',
    type: 'Événement',
    lieu: 'Palais des Congrès, Casablanca',
    statut: 'Planifié',
    etudiantId: '1'
  },
  {
    id: '3',
    titre: 'Séance d\'orientation',
    description: 'Séance avec le conseiller pédagogique',
    dateDebut: '2024-01-30T14:00:00',
    dateFin: '2024-01-30T15:00:00',
    type: 'Rendez-vous',
    lieu: 'Bureau des conseillers',
    statut: 'Terminé',
    etudiantId: '1'
  }
];

export const fetchEvents = createAsyncThunk('event/fetchAll', async () => {
  await mockApi.fetchAll('events');
  return mockEvents;
});

export const createEvent = createAsyncThunk('event/create', async (data: EventData) => {
  await mockApi.create('events', data);
  return { ...data, id: Date.now().toString(), statut: 'Planifié' };
});

export const updateEvent = createAsyncThunk('event/update', async ({ id, data }: { id: string; data: EventData }) => {
  await mockApi.update('events', id, data);
  return { ...data, id };
});

export const deleteEvent = createAsyncThunk('event/delete', async (id: string) => {
  await mockApi.delete('events', id);
  return id;
});

const eventSlice = createSlice({
  name: 'event',
  initialState: {
    items: mockEvents,
    loading: false,
    error: null,
    selectedDate: new Date().toISOString().split('T')[0]
  },
  reducers: {
    setSelectedDate: (state, action) => {
      state.selectedDate = action.payload;
    },
    updateStatut: (state, action) => {
      const { id, statut } = action.payload;
      const event = state.items.find(item => item.id === id);
      if (event) {
        event.statut = statut;
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEvents.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(createEvent.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updateEvent.fulfilled, (state, action) => {
        const index = state.items.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(deleteEvent.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
      });
  }
});

export const { setSelectedDate, updateStatut } = eventSlice.actions;
export default eventSlice.reducer;