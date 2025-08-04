import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store.ts';

// Layout
import Layout from '../components/layout/Layout.tsx';

// Auth components
import Login from '../pages/auth/Login.tsx';
import Register from '../pages/auth/Register.tsx';

// Inscription
import InscriptionPage from '../pages/InscriptionPage.tsx';
import Inscription from '../pages/Inscription.tsx';

// Protected route components
import ProtectedRoute, { StudentRoute, EmployeeRoute, SecretaireRoute, AdminRoute } from './ProtectedRoute.tsx';

// Student pages
import StudentDashboard from '../pages/student/Dashboard.tsx';
import StudentProfile from '../pages/student/profil/ProfileContainer.tsx';
import FamilleList from '../pages/student/famille/FamilleList.tsx';
import TuteurList from '../pages/student/tuteur/TuteurList.tsx';
import BaccalaureatList from '../pages/student/baccalaureat/BaccalaureatList.tsx';
import NotesList from '../pages/student/notes/NotesList.tsx';
import CertificatsList from '../pages/student/certificats/CertificatsList.tsx';
import LanguesList from '../pages/student/langues/LanguesList.tsx';
import LoisirssList from '../pages/student/loisirs/LoisirssList.tsx';
import DocumentsList from '../pages/student/documents/DocumentsList.tsx';
import AbonnementPage from '../pages/student/abonnement/AbonnementPage.tsx';
import PaiementsList from '../pages/student/paiements/PaiementsList.tsx';
import CandidaturesList from '../pages/student/candidatures/CandidaturesList.tsx';
import UniversitesList from '../pages/student/universites/UniversitesList.tsx';
import NotificationsList from '../pages/student/notifications/NotificationsList.tsx';
import MessagerieView from '../pages/student/messagerie/MessagerieView.tsx';
import CalendrierView from '../pages/student/calendrier/CalendrierView.tsx';

// Employee pages
import EmployeeDashboard from '../pages/employee/Dashboard.tsx';
import EmployeeEtudiants from '../pages/employee/etudiants/EtudiantsList.tsx';
import EmployeeCandidatures from '../pages/employee/candidatures/CandidaturesList.tsx';
import EmployeeDocuments from '../pages/employee/documents/DocumentsList.tsx';
import EmployeePaiements from '../pages/employee/paiements/PaiementsList.tsx';
import EmployeeMessagerie from '../pages/employee/messagerie/MessagerieView.tsx';

// Secretaire pages
import SecretaireDashboard from '../pages/secretaire/Dashboard.tsx';
import SecretaireAffectations from '../pages/secretaire/affectations/AffectationsList.tsx';

// Admin pages
import AdminDashboard from '../pages/admin/Dashboard.tsx';
import AdminUsers from '../pages/admin/utilisateurs/UsersList.tsx';

// Imports commentés car routes non utilisées
// import AdminUniversites from '../pages/admin/universites/UniversitesList';
// import AdminVilles from '../pages/admin/villes/VillesList';
// import AdminBranches from '../pages/admin/branches/BranchesList';
// import AdminOptions from '../pages/admin/options/OptionsList';
// import AdminOffres from '../pages/admin/offres/OffresList';
// import AdminArticles from '../pages/admin/articles/ArticlesList';
// import AdminCandidatures from '../pages/admin/candidatures/CandidaturesList';
// import AdminTransactions from '../pages/admin/transactions/TransactionsList';
// import AdminStatistiques from '../pages/admin/statistiques/StatistiquesView';


const AppRouter = () => {
  const { isAuthenticated, role } = useSelector((state: RootState) => state.auth);

  const getDashboardRoute = () => {
    switch (role) {
      case 'etudiant':
        return '/dashboard';
      case 'employee':
        return '/employee/dashboard';
      case 'secretaire':
        return '/secretaire/dashboard';
      case 'admin':
        return '/admin/dashboard';
      default:
        return '/dashboard';
    }
  };

  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route 
          path="/login" 
          element={!isAuthenticated ? <Login /> : <Navigate to={getDashboardRoute()} replace />} 
        />
        <Route 
          path="/register" 
          element={!isAuthenticated ? <Register /> : <Navigate to={getDashboardRoute()} replace />} 
        />
        <Route 
          path="/inscription-complete" 
          element={<InscriptionPage />} 
        />
        
        {/* Root redirect */}
        <Route 
          path="/" 
          element={
            isAuthenticated ? 
              <Navigate to={getDashboardRoute()} replace /> : 
              <Navigate to="/login" replace />
          } 
        />

        {/* Protected routes */}
        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          {/* Student routes */}
          <Route path="dashboard" element={
            <StudentRoute>
              <StudentDashboard />
            </StudentRoute>
          } />
          <Route path="profil/*" element={
            <StudentRoute requiresSubscription={false}>
              <StudentProfile />
            </StudentRoute>
          } />
          <Route path="inscription" element={
            <StudentRoute requiresSubscription={false}>
              <Inscription />
            </StudentRoute>
          } />
          <Route path="famille" element={
            <StudentRoute>
              <FamilleList />
            </StudentRoute>
          } />
          <Route path="tuteur" element={
            <StudentRoute>
              <TuteurList />
            </StudentRoute>
          } />
          <Route path="baccalaureat" element={
            <StudentRoute>
              <BaccalaureatList />
            </StudentRoute>
          } />
          <Route path="notes" element={
            <StudentRoute>
              <NotesList />
            </StudentRoute>
          } />
          <Route path="certificats" element={
            <StudentRoute>
              <CertificatsList />
            </StudentRoute>
          } />
          <Route path="langues" element={
            <StudentRoute>
              <LanguesList />
            </StudentRoute>
          } />
          <Route path="loisirs" element={
            <StudentRoute>
              <LoisirssList />
            </StudentRoute>
          } />
          <Route path="documents" element={
            <StudentRoute>
              <DocumentsList />
            </StudentRoute>
          } />
          <Route path="abonnement" element={
            <StudentRoute requiresSubscription={false}>
              <AbonnementPage />
            </StudentRoute>
          } />
          <Route path="paiements" element={
            <StudentRoute>
              <PaiementsList />
            </StudentRoute>
          } />
          <Route path="candidatures" element={
            <StudentRoute>
              <CandidaturesList />
            </StudentRoute>
          } />
          <Route path="universites" element={
            <StudentRoute requiresSubscription={false}>
              <UniversitesList />
            </StudentRoute>
          } />
          <Route path="notifications" element={
            <StudentRoute>
              <NotificationsList />
            </StudentRoute>
          } />
          <Route path="messagerie" element={
            <StudentRoute>
              <MessagerieView />
            </StudentRoute>
          } />
          <Route path="calendrier" element={
            <StudentRoute>
              <CalendrierView />
            </StudentRoute>
          } />

          {/* Employee routes */}
          <Route path="employee/dashboard" element={
            <EmployeeRoute>
              <EmployeeDashboard />
            </EmployeeRoute>
          } />
          <Route path="employee/etudiants" element={
            <EmployeeRoute>
              <EmployeeEtudiants />
            </EmployeeRoute>
          } />
          <Route path="employee/candidatures" element={
            <EmployeeRoute>
              <EmployeeCandidatures />
            </EmployeeRoute>
          } />
          <Route path="employee/documents" element={
            <EmployeeRoute>
              <EmployeeDocuments />
            </EmployeeRoute>
          } />
          <Route path="employee/paiements" element={
            <EmployeeRoute>
              <EmployeePaiements />
            </EmployeeRoute>
          } />
          <Route path="employee/messagerie" element={
            <EmployeeRoute>
              <EmployeeMessagerie />
            </EmployeeRoute>
          } />

          {/* Secretaire routes */}
          <Route path="secretaire/dashboard" element={
            <SecretaireRoute>
              <SecretaireDashboard />
            </SecretaireRoute>
          } />
          <Route path="secretaire/etudiants" element={
            <SecretaireRoute>
              <EmployeeEtudiants />
            </SecretaireRoute>
          } />
          <Route path="secretaire/candidatures" element={
            <SecretaireRoute>
              <EmployeeCandidatures />
            </SecretaireRoute>
          } />
          <Route path="secretaire/documents" element={
            <SecretaireRoute>
              <EmployeeDocuments />
            </SecretaireRoute>
          } />
          <Route path="secretaire/paiements" element={
            <SecretaireRoute>
              <EmployeePaiements />
            </SecretaireRoute>
          } />
          <Route path="secretaire/messagerie" element={
            <SecretaireRoute>
              <EmployeeMessagerie />
            </SecretaireRoute>
          } />
          <Route path="secretaire/affectations" element={
            <SecretaireRoute>
              <SecretaireAffectations />
            </SecretaireRoute>
          } />

          {/* Admin routes */}
          <Route path="admin/dashboard" element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          } />
          <Route path="admin/utilisateurs" element={
            <AdminRoute>
              <AdminUsers />
            </AdminRoute>
          } />
          {/* <Route path="admin/universites" element={
            <AdminRoute>
              <AdminUniversites />
            </AdminRoute>
          } />
          <Route path="admin/villes" element={
            <AdminRoute>
              <AdminVilles />
            </AdminRoute>
          } />
          <Route path="admin/branches" element={
            <AdminRoute>
              <AdminBranches />
            </AdminRoute>
          } />
          <Route path="admin/options" element={
            <AdminRoute>
              <AdminOptions />
            </AdminRoute>
          } />
          <Route path="admin/offres" element={
            <AdminRoute>
              <AdminOffres />
            </AdminRoute>
          } />
          <Route path="admin/articles" element={
            <AdminRoute>
              <AdminArticles />
            </AdminRoute>
          } />
          <Route path="admin/candidatures" element={
            <AdminRoute>
              <AdminCandidatures />
            </AdminRoute>
          } />
          <Route path="admin/transactions" element={
            <AdminRoute>
              <AdminTransactions />
            </AdminRoute>
          } />
          <Route path="admin/statistiques" element={
            <AdminRoute>
              <AdminStatistiques />
            </AdminRoute>
          } /> */}
        </Route>

        {/* 404 and error routes */}
        <Route path="/unauthorized" element={<div>Unauthorized</div>} />
        <Route path="*" element={<div>Page not found</div>} />
      </Routes>
    </Router>
  );
};

export default AppRouter;