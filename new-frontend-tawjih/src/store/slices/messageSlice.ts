import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockApi } from '../../services/api';
interface MessageData{
  id: string;
  expediteurId: string;
  destinataireId: string;
  expediteurNom: string;
  destinataireNom: string;
  sujet: string;
  contenu: string;
  date: string;
  lu: boolean;
  threadId: string;
}

const mockMessages = [
  {
    id: '1',
    expediteurId: '1',
    destinataireId: '2',
    expediteurNom: 'Ahmed Bennani',
    destinataireNom: 'Conseiller Premium',
    sujet: 'Question sur ma candidature',
    contenu: 'Bonjour, j\'aimerais avoir des informations sur l\'état de ma candidature à l\'Université Mohammed V.',
    date: '2024-01-20T10:30:00',
    lu: false,
    threadId: 'thread_1'
  },
  {
    id: '2',
    expediteurId: '2',
    destinataireId: '1',
    expediteurNom: 'Conseiller Premium',
    destinataireNom: 'Ahmed Bennani',
    sujet: 'Re: Question sur ma candidature',
    contenu: 'Bonjour Ahmed, votre candidature est actuellement en cours d\'examen. Vous devriez recevoir une réponse dans les 5 jours ouvrables.',
    date: '2024-01-20T14:15:00',
    lu: false,
    threadId: 'thread_1'
  },
  {
    id: '3',
    expediteurId: '1',
    destinataireId: '2',
    expediteurNom: 'Ahmed Bennani',
    destinataireNom: 'Conseiller Premium',
    sujet: 'Documents manquants',
    contenu: 'J\'ai remarqué qu\'il me manque certains documents pour ma candidature. Pourriez-vous me dire lesquels exactement ?',
    date: '2024-01-19T16:45:00',
    lu: true,
    threadId: 'thread_2'
  }
];

export const fetchMessages = createAsyncThunk('message/fetchAll', async () => {
  await mockApi.fetchAll('messages');
  return mockMessages;
});

export const sendMessage = createAsyncThunk('message/send', async (data: MessageData) => {
  await mockApi.create('messages', data);
  return { 
    ...data, 
    id: Date.now().toString(),
    date: new Date().toISOString(),
    lu: false
  };
});

export const markMessageAsRead = createAsyncThunk('message/markAsRead', async (id: string) => {
  await mockApi.update('messages', id, { lu: true });
  return id;
});

const messageSlice = createSlice({
  name: 'message',
  initialState: {
    items: mockMessages,
    loading: false,
    error: null,
    selectedThread: null,
    unreadCount: mockMessages.filter(m => !m.lu).length
  },
  reducers: {
    setSelectedThread: (state, action) => {
      state.selectedThread = action.payload;
    },
    clearSelectedThread: (state) => {
      state.selectedThread = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMessages.fulfilled, (state, action) => {
        state.items = action.payload;
        state.unreadCount = action.payload.filter(m => !m.lu).length;
        state.loading = false;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(markMessageAsRead.fulfilled, (state, action) => {
        const message = state.items.find(item => item.id === action.payload);
        if (message && !message.lu) {
          message.lu = true;
          state.unreadCount -= 1;
        }
      });
  }
});

export const { setSelectedThread, clearSelectedThread } = messageSlice.actions;
export default messageSlice.reducer;