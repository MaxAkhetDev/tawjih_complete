import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { messageApi, Message } from '../../services/messageApi';

interface MessageState {
  messages: Message[];
  inbox: Message[];
  sent: Message[];
  unread: Message[];
  currentMessage: Message | null;
  loading: boolean;
  error: string | null;
  unreadCount: number;
}

const initialState: MessageState = {
  messages: [],
  inbox: [],
  sent: [],
  unread: [],
  currentMessage: null,
  loading: false,
  error: null,
  unreadCount: 0
};

export const fetchMessages = createAsyncThunk('message/fetchAll', async (_, { rejectWithValue }) => {
  try {
    return await messageApi.fetchAll();
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des messages');
  }
});

export const fetchInbox = createAsyncThunk('message/fetchInbox', async (_, { rejectWithValue }) => {
  try {
    return await messageApi.fetchInbox();
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement de la boîte de réception');
  }
});

export const fetchSent = createAsyncThunk('message/fetchSent', async (_, { rejectWithValue }) => {
  try {
    return await messageApi.fetchSent();
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des messages envoyés');
  }
});

export const fetchUnreadMessages = createAsyncThunk('message/fetchUnread', async (_, { rejectWithValue }) => {
  try {
    return await messageApi.fetchUnread();
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement des messages non lus');
  }
});

export const fetchMessageById = createAsyncThunk('message/fetchById', async (id: string, { rejectWithValue }) => {
  try {
    return await messageApi.fetchById(id);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du chargement du message');
  }
});

export const sendMessage = createAsyncThunk('message/send', async (data: {
  destinataire_id: string;
  objet: string;
  contenu: string;
}, { rejectWithValue }) => {
  try {
    return await messageApi.send(data);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de l\'envoi du message');
  }
});

export const markAsRead = createAsyncThunk('message/markAsRead', async (id: string, { rejectWithValue }) => {
  try {
    return await messageApi.markAsRead(id);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du marquage comme lu');
  }
});
// Alias pour compatibilité avec les imports existants
export { markAsRead as markMessageAsRead };

export const markAsUnread = createAsyncThunk('message/markAsUnread', async (id: string, { rejectWithValue }) => {
  try {
    return await messageApi.markAsUnread(id);
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors du marquage comme non lu');
  }
});

export const deleteMessage = createAsyncThunk('message/delete', async (id: string, { rejectWithValue }) => {
  try {
    await messageApi.delete(id);
    return id;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la suppression');
  }
});

export const deleteMultipleMessages = createAsyncThunk('message/deleteMultiple', async (ids: string[], { rejectWithValue }) => {
  try {
    await messageApi.deleteMultiple(ids);
    return ids;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Erreur lors de la suppression multiple');
  }
});
const messageSlice = createSlice({
  name: 'message',
  initialState,
  reducers: {
    setCurrentMessage: (state, action) => {
      state.currentMessage = action.payload;
    },
    clearCurrentMessage: (state) => {
      state.currentMessage = null;
    },
    clearError: (state) => {
      state.error = null;
    },
    updateUnreadCount: (state, action) => {
      state.unreadCount = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch all messages
      .addCase(fetchMessages.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        state.messages = action.payload;
        state.loading = false;
      })
      .addCase(fetchMessages.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch inbox
      .addCase(fetchInbox.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInbox.fulfilled, (state, action) => {
        state.inbox = action.payload;
        state.loading = false;
      })
      .addCase(fetchInbox.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Fetch sent messages
      .addCase(fetchSent.fulfilled, (state, action) => {
        state.sent = action.payload;
      })
      // Fetch unread messages
      .addCase(fetchUnreadMessages.fulfilled, (state, action) => {
        state.unread = action.payload;
        state.unreadCount = action.payload.length;
      })
      // Fetch message by ID
      .addCase(fetchMessageById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMessageById.fulfilled, (state, action) => {
        state.currentMessage = action.payload;
        state.loading = false;
      })
      .addCase(fetchMessageById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Send message
      .addCase(sendMessage.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.sent.push(action.payload);
        state.loading = false;
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Mark as read
      .addCase(markAsRead.fulfilled, (state, action) => {
        const message = action.payload;
        // Update in all relevant arrays
        const updateMessage = (msg: Message) => msg.id === message.id ? message : msg;
        state.messages = state.messages.map(updateMessage);
        state.inbox = state.inbox.map(updateMessage);
        state.unread = state.unread.filter(msg => msg.id !== message.id);
        state.unreadCount = Math.max(0, state.unreadCount - 1);
        if (state.currentMessage?.id === message.id) {
          state.currentMessage = message;
        }
      })
      // Mark as unread
      .addCase(markAsUnread.fulfilled, (state, action) => {
        const message = action.payload;
        const updateMessage = (msg: Message) => msg.id === message.id ? message : msg;
        state.messages = state.messages.map(updateMessage);
        state.inbox = state.inbox.map(updateMessage);
        if (!state.unread.find(msg => msg.id === message.id)) {
          state.unread.push(message);
          state.unreadCount += 1;
        }
        if (state.currentMessage?.id === message.id) {
          state.currentMessage = message;
        }
      })
      // Delete message
      .addCase(deleteMessage.fulfilled, (state, action) => {
        const messageId = action.payload;
        state.messages = state.messages.filter(msg => msg.id !== messageId);
        state.inbox = state.inbox.filter(msg => msg.id !== messageId);
        state.sent = state.sent.filter(msg => msg.id !== messageId);
        const wasUnread = state.unread.find(msg => msg.id === messageId);
        state.unread = state.unread.filter(msg => msg.id !== messageId);
        if (wasUnread) {
          state.unreadCount = Math.max(0, state.unreadCount - 1);
        }
        if (state.currentMessage?.id === messageId) {
          state.currentMessage = null;
        }
      })
      // Delete multiple messages
      .addCase(deleteMultipleMessages.fulfilled, (state, action) => {
        const messageIds = action.payload;
        const wasUnreadCount = state.unread.filter(msg => messageIds.includes(msg.id)).length;
        
        state.messages = state.messages.filter(msg => !messageIds.includes(msg.id));
        state.inbox = state.inbox.filter(msg => !messageIds.includes(msg.id));
        state.sent = state.sent.filter(msg => !messageIds.includes(msg.id));
        state.unread = state.unread.filter(msg => !messageIds.includes(msg.id));
        state.unreadCount = Math.max(0, state.unreadCount - wasUnreadCount);
        
        if (state.currentMessage && messageIds.includes(state.currentMessage.id)) {
          state.currentMessage = null;
        }
      });
  }
});

export default messageSlice.reducer;