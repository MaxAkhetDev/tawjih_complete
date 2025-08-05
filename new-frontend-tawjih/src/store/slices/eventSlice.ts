// Récupérer les événements de l'utilisateur connecté
export const fetchUserEvents = createAsyncThunk(
  'event/fetchUserEvents',
  async (_, { rejectWithValue }) => {
    try {
      return await eventApi.fetchUserEvents();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération des événements utilisateur');
    }
  }
);
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { eventApi, Event } from '../../services/eventApi';

type EventFilters = { [key: string]: any };

interface EventState {
  dbEvents: Event[];
  eventInfo: Event | null;
  upcomingEvents: Event[];
  calendarView: 'month' | 'week' | 'day';
  selectedDate: string;
  reminders: {
    id: string;
    event_id: string;
    type: 'email' | 'sms' | 'push';
    minutes_avant: number;
    active: boolean;
  }[];
  loading: boolean;
  error: string | null;
  loadingReminders: boolean;
}

// Actions asynchrones
export const fetchEvents = createAsyncThunk(
  'event/fetchAll',
  async (
    args: { filters?: EventFilters } = {},
    { rejectWithValue }
  ) => {
    try {
      return await eventApi.fetchAll();
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération des événements');
    }
  }
);

export const fetchEventsByDate = createAsyncThunk(
  'event/fetchByDate',
  async ({ startDate, endDate }: { startDate: string; endDate: string }, { rejectWithValue }) => {
    try {
      return await eventApi.fetchByDateRange(startDate, endDate);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération des événements');
    }
  }
);

export const fetchUpcomingEvents = createAsyncThunk(
  'event/fetchUpcoming',
  async (limit: number = 7, { rejectWithValue }) => {
    try {
      return await eventApi.fetchUpcoming(limit);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération des événements à venir');
    }
  }
);

export const fetchEventById = createAsyncThunk(
  'event/fetchById',
  async (id: string, { rejectWithValue }) => {
    try {
      return await eventApi.fetchById(id);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération de l\'événement');
    }
  }
);

export const createEvent = createAsyncThunk(
  'event/create',
  async (data: Partial<Event>, { rejectWithValue }) => {
    try {
      return await eventApi.create(data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la création de l\'événement');
    }
  }
);

export const updateEvent = createAsyncThunk(
  'event/update',
  async ({ id, data }: { id: string; data: Partial<Event> }, { rejectWithValue }) => {
    try {
      return await eventApi.update(id, data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la mise à jour de l\'événement');
    }
  }
);

export const deleteEvent = createAsyncThunk(
  'event/delete',
  async (id: string, { rejectWithValue }) => {
    try {
      await eventApi.delete(id);
      return id;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la suppression de l\'événement');
    }
  }
);

export const updateEventStatut = createAsyncThunk(
  'event/updateStatut',
  async (
    { id, statut }: { id: string; statut: 'planifie' | 'confirme' | 'annule' | 'reporte' | 'termine' },
    { rejectWithValue }
  ) => {
    // Map French status to English status expected by the API
    const statutMap: Record<string, 'active' | 'completed' | 'cancelled' | undefined> = {
      planifie: 'active',
      confirme: 'active',
      annule: 'cancelled',
      reporte: 'active',
      termine: 'completed',
    };
    try {
      return await eventApi.update(id, { statut: statutMap[statut] });
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la mise à jour du statut');
    }
  }
);

export const confirmEventParticipation = createAsyncThunk(
  'event/confirmParticipation',
  async ({ id, participe }: { id: string; participe: boolean }, { rejectWithValue }) => {
    try {
      return await eventApi.confirmParticipation(id, participe);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la confirmation de participation');
    }
  }
);

export const fetchEventReminders = createAsyncThunk(
  'event/fetchReminders',
  async (eventId: string, { rejectWithValue }) => {
    try {
      return await eventApi.getReminders(eventId);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la récupération des rappels');
    }
  }
);

export const createEventReminder = createAsyncThunk(
  'event/createReminder',
  async ({ eventId, type, minutesAvant }: { eventId: string; type: 'email' | 'sms' | 'push'; minutesAvant: number }, { rejectWithValue }) => {
    try {
      return await eventApi.createReminder(eventId, type, minutesAvant);
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la création du rappel');
    }
  }
);

export const deleteEventReminder = createAsyncThunk(
  'event/deleteReminder',
  async (reminderId: string, { rejectWithValue }) => {
    try {
      await eventApi.deleteReminder(reminderId);
      return reminderId;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de la suppression du rappel');
    }
  }
);

export const exportEventCalendar = createAsyncThunk(
  'event/export',
  async ({ filters, format }: { filters?: EventFilters; format?: 'ics' | 'pdf' }, { rejectWithValue }) => {
    try {
      const blob = await eventApi.exportCalendar(filters, format);
      return blob;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Erreur lors de l\'export');
    }
  }
);

const initialState: EventState = {
  dbEvents: [],
  eventInfo: null,
  upcomingEvents: [],
  calendarView: 'month',
  selectedDate: new Date().toISOString().split('T')[0],
  reminders: [],
  loading: false,
  error: null,
  loadingReminders: false,
};

const eventSlice = createSlice({
  name: 'event',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setSelectedDate: (state, action) => {
      state.selectedDate = action.payload;
    },
    setCalendarView: (state, action) => {
      state.calendarView = action.payload;
    },
    clearEventInfo: (state) => {
      state.eventInfo = null;
    },
    updateEventLocally: (state, action) => {
      const { id, updates } = action.payload;
      const index = state.dbEvents.findIndex(item => item.id === id);
      if (index !== -1) {
        state.dbEvents[index] = { ...state.dbEvents[index], ...updates };
      }
      if (state.eventInfo?.id === id) {
        state.eventInfo = { ...state.eventInfo, ...updates };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all events
      .addCase(fetchEvents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEvents.fulfilled, (state, action) => {
        state.loading = false;
        state.dbEvents = action.payload;
      })
      .addCase(fetchEvents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch user events
      .addCase(fetchUserEvents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserEvents.fulfilled, (state, action) => {
        state.loading = false;
        state.dbEvents = action.payload;
      })
      .addCase(fetchUserEvents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch events by date
      .addCase(fetchEventsByDate.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEventsByDate.fulfilled, (state, action) => {
        state.loading = false;
        state.dbEvents = action.payload;
      })
      .addCase(fetchEventsByDate.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch upcoming events
      .addCase(fetchUpcomingEvents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUpcomingEvents.fulfilled, (state, action) => {
        state.loading = false;
        state.upcomingEvents = action.payload;
      })
      .addCase(fetchUpcomingEvents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch event by ID
      .addCase(fetchEventById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEventById.fulfilled, (state, action) => {
        state.loading = false;
        state.eventInfo = action.payload;
      })
      .addCase(fetchEventById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Create event
      .addCase(createEvent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createEvent.fulfilled, (state, action) => {
        state.loading = false;
        state.dbEvents.push(action.payload);
      })
      .addCase(createEvent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update event
      .addCase(updateEvent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateEvent.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.dbEvents.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.dbEvents[index] = action.payload;
        }
        if (state.eventInfo?.id === action.payload.id) {
          state.eventInfo = action.payload;
        }
      })
      .addCase(updateEvent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Delete event
      .addCase(deleteEvent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteEvent.fulfilled, (state, action) => {
        state.loading = false;
        state.dbEvents = state.dbEvents.filter(item => item.id !== action.payload);
        state.upcomingEvents = state.upcomingEvents.filter(item => item.id !== action.payload);
        if (state.eventInfo?.id === action.payload) {
          state.eventInfo = null;
        }
      })
      .addCase(deleteEvent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Update event statut
      .addCase(updateEventStatut.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateEventStatut.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.dbEvents.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.dbEvents[index] = action.payload;
        }
        if (state.eventInfo?.id === action.payload.id) {
          state.eventInfo = action.payload;
        }
      })
      .addCase(updateEventStatut.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Confirm participation
      .addCase(confirmEventParticipation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(confirmEventParticipation.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.dbEvents.findIndex(item => item.id === action.payload.id);
        if (index !== -1) {
          state.dbEvents[index] = action.payload;
        }
        if (state.eventInfo?.id === action.payload.id) {
          state.eventInfo = action.payload;
        }
      })
      .addCase(confirmEventParticipation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch reminders
      .addCase(fetchEventReminders.pending, (state) => {
        state.loadingReminders = true;
        state.error = null;
      })
      .addCase(fetchEventReminders.fulfilled, (state, action) => {
        state.loadingReminders = false;
        state.reminders = action.payload;
      })
      .addCase(fetchEventReminders.rejected, (state, action) => {
        state.loadingReminders = false;
        state.error = action.payload as string;
      })
      // Create reminder
      .addCase(createEventReminder.pending, (state) => {
        state.loadingReminders = true;
        state.error = null;
      })
      .addCase(createEventReminder.fulfilled, (state, action) => {
        state.loadingReminders = false;
        state.reminders.push(action.payload);
      })
      .addCase(createEventReminder.rejected, (state, action) => {
        state.loadingReminders = false;
        state.error = action.payload as string;
      })
      // Delete reminder
      .addCase(deleteEventReminder.pending, (state) => {
        state.loadingReminders = true;
        state.error = null;
      })
      .addCase(deleteEventReminder.fulfilled, (state, action) => {
        state.loadingReminders = false;
        state.reminders = state.reminders.filter(reminder => reminder.id !== action.payload);
      })
      .addCase(deleteEventReminder.rejected, (state, action) => {
        state.loadingReminders = false;
        state.error = action.payload as string;
      })
      // Export calendar
      .addCase(exportEventCalendar.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(exportEventCalendar.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(exportEventCalendar.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  }
});

export const { 
  clearError, 
  setSelectedDate, 
  setCalendarView, 
  clearEventInfo,
  updateEventLocally 
} = eventSlice.actions;

export default eventSlice.reducer;

// Export alias for consistency with other slices
export { updateEventStatut as updateStatut };