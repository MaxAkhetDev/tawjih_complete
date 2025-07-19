import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../mes-composants/Slices/authSlice';
import etudiantReducer from '../mes-composants/Slices/etudiantSlice';
import parentmpReducer from '../mes-composants/Slices/parentmpSlice';
import tuteurReducer from '../mes-composants/Slices/tuteurSlice';
import bacnoteReducer from '../mes-composants/Slices/bacnoteSlice';
import supinfoReducer from '../mes-composants/Slices/supinfoSlice';
import candidatureReducer from '../mes-composants/Slices/candidatureSlice';
import userReducer from '../mes-composants/Slices/userSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    etudiant: etudiantReducer,
    parentmp: parentmpReducer,
    tuteur: tuteurReducer,
    bacnote: bacnoteReducer,
    supinfo: supinfoReducer,
    candidature: candidatureReducer,
    user: userReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false
    })
});

export default store;
