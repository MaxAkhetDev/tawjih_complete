import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { notificationApi, LegacyNotification, SendNotificationData } from '../../services/notificationApi';

interface NotificationState {
  notifications: LegacyNotification[];
  unreadNotifications: LegacyNotification[];
  currentNotification: LegacyNotification | null;
  unreadCount: number;
  loading: boolean;
  error: string | null;
}

const initialState: NotificationState = {
  notifications: [],
  unreadNotifications: [],
  currentNotification: null,
  unreadCount: 0,
  loading: false,
  error: null
};

export const fetchNotifications = createAsyncThunk('notification/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const notifications = await notificationApi.fetchAll();
    // Vérifier que c'est bien un tableau
    if (Array.isArray(notifications)) {
      return notifications;
    } else {
      console.error('fetchNotifications: received non-array data:', notifications);
      return rejectWithValue('Format de données invalide reçu du serveur');
    }
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des notifications');
  }
});

export const fetchUnreadNotifications = createAsyncThunk('notification/fetchUnread', async (_, { rejectWithValue }) => {
  try {
    const notifications = await notificationApi.fetchUnread();
    // Vérifier que c'est bien un tableau
    if (Array.isArray(notifications)) {
      return notifications;
    } else {
      console.error('fetchUnreadNotifications: received non-array data:', notifications);
      return rejectWithValue('Format de données invalide reçu du serveur');
    }
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des notifications non lues');
  }
});

export const markAsRead = createAsyncThunk('notification/markAsRead', async (id: string, { rejectWithValue }) => {
  try {
    await notificationApi.markAsRead(id);
    return { id };
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du marquage comme lu');
  }
});

export const markAllAsRead = createAsyncThunk('notification/markAllAsRead', async (_, { rejectWithValue }) => {
  try {
    await notificationApi.markAllAsRead();
    return true;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du marquage de toutes les notifications');
  }
});

export const deleteNotification = createAsyncThunk('notification/delete', async (id: string, { rejectWithValue }) => {
  try {
    await notificationApi.delete(id);
    return id;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la suppression');
  }
});

export const sendNotificationToUser = createAsyncThunk('notification/sendToUser', async (data: SendNotificationData, { rejectWithValue }) => {
  try {
    return await notificationApi.sendToUser(data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de l\'envoi de la notification');
  }
});

export const sendNotificationToAll = createAsyncThunk('notification/sendToAll', async (data: {
  titre: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  url?: string;
}, { rejectWithValue }) => {
  try {
    await notificationApi.sendToAllUsers(data);
    return true;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de l\'envoi de la notification à tous');
  }
});

const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearCurrentNotification: (state) => {
      state.currentNotification = null;
    },
    updateUnreadCount: (state, action) => {
      state.unreadCount = action.payload;
    },
    addNotification: (state, action) => {
      state.notifications.unshift(action.payload);
      if (!action.payload.lu) {
        state.unreadNotifications.unshift(action.payload);
        state.unreadCount += 1;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.loading = false;
        // Double vérification que le payload est un tableau
        if (Array.isArray(action.payload)) {
          state.notifications = action.payload;
        } else {
          console.error('Redux fetchNotifications.fulfilled: payload is not an array:', action.payload);
          state.notifications = [];
          state.error = 'Format de données invalide';
        }
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchUnreadNotifications.fulfilled, (state, action) => {
        // Double vérification que le payload est un tableau
        if (Array.isArray(action.payload)) {
          state.unreadNotifications = action.payload;
          state.unreadCount = action.payload.length;
        } else {
          console.error('Redux fetchUnreadNotifications.fulfilled: payload is not an array:', action.payload);
          state.unreadNotifications = [];
          state.unreadCount = 0;
          state.error = 'Format de données invalide';
        }
      })
      .addCase(markAsRead.fulfilled, (state, action) => {
        const notification = state.notifications.find(n => n.id === action.payload.id);
        if (notification) {
          notification.lu = true;
        }
        state.unreadNotifications = state.unreadNotifications.filter(n => n.id !== action.payload.id);
        state.unreadCount = Math.max(0, state.unreadCount - 1);
      })
      .addCase(markAllAsRead.fulfilled, (state) => {
        state.notifications.forEach(n => n.lu = true);
        state.unreadNotifications = [];
        state.unreadCount = 0;
      })
      .addCase(deleteNotification.fulfilled, (state, action) => {
        state.notifications = state.notifications.filter(n => n.id !== action.payload);
        state.unreadNotifications = state.unreadNotifications.filter(n => n.id !== action.payload);
        state.unreadCount = state.unreadNotifications.length;
      })
      .addCase(sendNotificationToUser.fulfilled, (state, action) => {
        state.notifications.unshift(action.payload);
      });
  }
});

export const { 
  clearError, 
  clearCurrentNotification, 
  updateUnreadCount, 
  addNotification 
} = notificationSlice.actions;

export default notificationSlice.reducer;
