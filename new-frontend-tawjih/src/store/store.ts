import { configureStore } from '@reduxjs/toolkit';
import authSlice from './slices/authSlice';
import inscriptionSlice from './slices/inscriptionSlice';
import etudiantSlice from './slices/etudiantSlice';
import parentmpSlice from './slices/parentmpSlice';
import tuteurSlice from './slices/tuteurSlice';
import baccalaureatSlice from './slices/baccalaureatSlice';
import noteSlice from './slices/noteSlice';
import certificatSlice from './slices/certificatSlice';
import parleSlice from './slices/parleSlice';
import pratiqueSlice from './slices/pratiqueSlice';
import documentSlice from './slices/documentSlice';
import abonnementSlice from './slices/abonnementSlice';
import offreSlice from './slices/offreSlice';
import candidatureSlice from './slices/candidatureSlice';
import universiteSlice from './slices/universiteSlice';
import villeSlice from './slices/villeSlice';
import brancheSlice from './slices/brancheSlice';
import optionSlice from './slices/optionSlice';
import paiementSlice from './slices/paiementSlice';
import employeeStatsSlice from './slices/employeeStatsSlice';
import messageSlice from './slices/messageSlice';
import notificationSlice from './slices/notificationSlice';
import assignmentSlice from './slices/assignmentSlice';
import userSlice from './slices/userSlice';
import articleSlice from './slices/articleSlice';
import statistiqueSlice from './slices/statistiqueSlice';
import eventSlice from './slices/eventSlice';
import transactionSlice from './slices/transactionSlice';
import testSlice from './slices/testSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    etudiant: etudiantSlice,
    parentmp: parentmpSlice,
    tuteur: tuteurSlice,
    baccalaureat: baccalaureatSlice,
    note: noteSlice,
    certificat: certificatSlice,
    parle: parleSlice,
    pratique: pratiqueSlice,
    document: documentSlice,
    abonnement: abonnementSlice,
    offre: offreSlice,
    candidature: candidatureSlice,
    universite: universiteSlice,
    ville: villeSlice,
    branche: brancheSlice,
    option: optionSlice,
    paiement: paiementSlice,
    employeeStats: employeeStatsSlice,
    message: messageSlice,
    notification: notificationSlice,
    assignment: assignmentSlice,
    user: userSlice,
    article: articleSlice,
    statistique: statistiqueSlice,
    event: eventSlice,
    transaction: transactionSlice,
    test: testSlice,
    inscription: inscriptionSlice
  },
});


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;