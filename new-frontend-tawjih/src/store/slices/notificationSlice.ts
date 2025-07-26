import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';
interface NotificationData {
  id: string;
  userId: string;
  titre: string;
  message: string;
  type: string;
  lu: boolean;
  date: string;
  lien: string;
}

const mockNotifications = [
  {
    id: '1',
    userId: '1',
    titre: 'Candidature acceptée',
    message: 'Votre candidature à l\'Université Mohammed V a été acceptée !',
    type: 'success',
    lu: false,
    date: '2024-01-20',
    lien: '/candidatures/1'
  },
  {
    id: '2',
    userId: '1',
    titre: 'Document à vérifier',
    message: 'Votre CV nécessite une révision. Veuillez vérifier les commentaires.',
    type: 'warning',
    lu: false,
    date: '2024-01-19',
    lien: '/documents/1'
  },
  {
    id: '3',
    userId: '1',
    titre: 'Nouveau message',
    message: 'Vous avez reçu un nouveau message de votre conseiller.',
    type: 'info',
    lu: true,
    date: '2024-01-18',
    lien: '/messagerie'
  },
  {
    id: '4',
    userId: '1',
    titre: 'Paiement confirmé',
    message: 'Votre paiement de 499 DH a été confirmé avec succès.',
    type: 'success',
    lu: true,
    date: '2024-01-01',
    lien: '/paiements/1'
  },
  {
    id: '5',
    userId: '1',
    titre: 'Profil incomplet',
    message: 'Complétez votre profil pour améliorer vos chances d\'admission.',
    type: 'warning',
    lu: false,
    date: '2024-01-15',
    lien: '/profil'
  }
];

export const fetchNotifications = createAsyncThunk('notification/fetchAll', async () => {
  await mockApi.fetchAll('notifications');
  return mockNotifications;
});

export const markAsRead = createAsyncThunk('notification/markAsRead', async (id: string) => {
  await mockApi.update('notifications', id, { lu: true });
  return id;
});

export const deleteNotification = createAsyncThunk('notification/delete', async (id: string) => {
  await mockApi.delete('notifications', id);
  return id;
});

const notificationSlice = createSlice({
  name: 'notification',
  initialState: {
    items: mockNotifications,
    loading: false,
    error: null,
    unreadCount: mockNotifications.filter(n => !n.lu).length
  },
  reducers: {
    markAllAsRead: (state) => {
      state.items.forEach(item => item.lu = true);
      state.unreadCount = 0;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.items = action.payload;
        state.unreadCount = action.payload.filter(n => !n.lu).length;
        state.loading = false;
      })
      .addCase(markAsRead.fulfilled, (state, action) => {
        const notification = state.items.find(item => item.id === action.payload);
        if (notification && !notification.lu) {
          notification.lu = true;
          state.unreadCount -= 1;
        }
      })
      .addCase(deleteNotification.fulfilled, (state, action) => {
        const notification = state.items.find(item => item.id === action.payload);
        if (notification && !notification.lu) {
          state.unreadCount -= 1;
        }
        state.items = state.items.filter(item => item.id !== action.payload);
      });
  }
});

export const { markAllAsRead } = notificationSlice.actions;
export default notificationSlice.reducer;