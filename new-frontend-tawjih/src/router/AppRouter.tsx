import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import UnauthorizedPage from '../pages/auth/UnauthorizedPage';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store.ts';

// Layout
import Layout from '../components/layout/Layout.tsx';

// Auth components
import Login from '../pages/auth/Login.tsx';
import Register from '../pages/auth/Register.tsx';

// Inscription
import Inscription from '../pages/Inscription.tsx';

// Protected route components
import ProtectedRoute, { StudentRoute, EmployeeRoute, SecretaireRoute, AdminRoute, AdminSecretaireRoute } from './ProtectedRoute.tsx';

// Student pages
import StudentDashboard from '../pages/student/Dashboard.tsx';
import StudentProfile from '../pages/student/profil/StudentProfile.tsx';
import FamillePage from '../pages/student/famille/Famille.tsx';
import TuteurPage from '../pages/student/tuteur/Tuteur.tsx';
import BaccalaureatPage from '../pages/student/baccalaureat/Baccalaureat.tsx';
import NotesList from '../pages/student/notes/NotesList.tsx';
import CertificatsList from '../pages/student/certificats/MesCertificats.tsx';
import LanguesList from '../pages/student/langues/MesLangues.tsx';
import LoisirssList from '../pages/student/loisirs/MesLoisirs.tsx';
import DocumentsList from '../pages/student/documents/MesDocuments.tsx';
import AbonnementPage from '../pages/student/abonnement/AbonnementPage.tsx';
import PaiementsList from '../pages/student/paiements/PaiementsList.tsx';
import CandidaturesList from '../pages/student/candidatures/MesCandidatures.tsx';
import UniversitesList from '../pages/student/universites/UniversitesList.tsx';
import NotificationsList from '../pages/student/notifications/NotificationsList.tsx';
import { MessagerieEtudiant } from '../pages/student/MessagerieEtudiant.tsx';
import CalendrierView from '../pages/student/calendrier/CalendrierView.tsx';
import { ProfileCompletionPage } from '../pages/student/ProfileCompletionPage.tsx';

// Employee pages
import EmployeeDashboard from '../pages/employee/Dashboard.tsx';
import EmployeeProfile from '../pages/employee/profil/EmployeeProfile.tsx';
import EmployeeEtudiants from '../pages/employee/etudiants/EtudiantsList.tsx';
import EmployeeCandidatures from '../pages/employee/candidatures/GestionCandidatures.tsx';
import EmployeeDocuments from '../pages/employee/documents/DocumentsList.tsx';
import EmployeePaiements from '../pages/employee/paiements/PaiementsList.tsx';
import { MessagerieEmployee } from '../pages/employee/MessagerieEmployee.tsx';
import EmployeeNotificationsList from '../pages/employee/notifications/NotificationsList.tsx';

// Secretaire pages
import SecretaireDashboard from '../pages/secretaire/Dashboard.tsx';
import SecretaireProfile from '../pages/secretaire/profil/SecretaireProfile.tsx';
import SecretaireAffectations from '../pages/secretaire/affectations/AffectationsList.tsx';
import SecretaireCandidatures from '../pages/secretaire/candidatures/GestionCandidatures.tsx';
import { MessagerieSecretaire } from '../pages/secretaire/MessagerieSecretaire.tsx';
import SecretaireNotificationsList from '../pages/secretaire/notifications/NotificationsList.tsx';

// Admin pages
import DashboardNew from '../pages/admin/DashboardNew.tsx';
import AdminProfile from '../pages/admin/profil/AdminProfile.tsx';
import AdminUsers from '../pages/admin/utilisateurs/UsersList.tsx';
import AdminUniversites from '../pages/admin/universites/UniversitesList';
import AdminVilles from '../pages/admin/villes/VillesList';
import AdminBranches from '../pages/admin/branches/BranchesList';
import AdminOptions from '../pages/admin/options/OptionsList';
import AdminOffres from '../pages/admin/offres/OffresList';
import AdminArticles from '../pages/admin/articles/ArticlesList';
import AdminEtudiants from '../pages/admin/etudiants/EtudiantsList';
import EtudiantCrudManager from '../pages/admin/etudiants/EtudiantCrudManager';
import EtudiantConseillerManager from '../pages/admin/etudiants/EtudiantConseillerManager';
import ConseillerTestPage from '../pages/admin/etudiants/ConseillerTestPage';
import EtudiantsAdvancedList from '../pages/admin/etudiants/EtudiantsAdvancedList';
import SimpleEtudiantCreation from '../pages/admin/etudiants/SimpleEtudiantCreation';
import AdminCandidatures from '../pages/admin/candidatures/GestionCandidatures.tsx';
import { MessagerieAdmin } from '../pages/admin/MessagerieAdmin.tsx';
import AdminNotificationsList from '../pages/admin/notifications/NotificationsList.tsx';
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
              <FamillePage />
            </StudentRoute>
          } />
          <Route path="tuteur" element={
            <StudentRoute>
              <TuteurPage />
            </StudentRoute>
          } />
          <Route path="baccalaureat" element={
            <StudentRoute>
              <BaccalaureatPage />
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
              <MessagerieEtudiant />
            </StudentRoute>
          } />
          <Route path="calendrier" element={
            <StudentRoute>
              <CalendrierView />
            </StudentRoute>
          } />
          <Route path="profil/completion" element={
            <StudentRoute requiresSubscription={false}>
              <ProfileCompletionPage />
            </StudentRoute>
          } />

          {/* Employee routes */}
          <Route path="employee/dashboard" element={
            <EmployeeRoute>
              <EmployeeDashboard />
            </EmployeeRoute>
          } />
          <Route path="employee/profil" element={
            <EmployeeRoute>
              <EmployeeProfile />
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
              <MessagerieEmployee />
            </EmployeeRoute>
          } />
          <Route path="employee/notifications" element={
            <EmployeeRoute>
              <EmployeeNotificationsList />
            </EmployeeRoute>
          } />

          {/* Secretaire routes */}
          <Route path="secretaire/dashboard" element={
            <SecretaireRoute>
              <SecretaireDashboard />
            </SecretaireRoute>
          } />
          <Route path="secretaire/profil" element={
            <SecretaireRoute>
              <SecretaireProfile />
            </SecretaireRoute>
          } />
          <Route path="secretaire/etudiants" element={
            <SecretaireRoute>
              <EmployeeEtudiants />
            </SecretaireRoute>
          } />
          
          {/* Routes avancées de gestion des étudiants pour secrétaires */}
          <Route path="secretaire/etudiants/gestion" element={
            <AdminSecretaireRoute>
              <EtudiantsAdvancedList />
            </AdminSecretaireRoute>
          } />
          <Route path="secretaire/etudiants/create" element={
            <AdminSecretaireRoute>
              <SimpleEtudiantCreation />
            </AdminSecretaireRoute>
          } />
          <Route path="secretaire/etudiants/create-complet" element={
            <AdminSecretaireRoute>
              <EtudiantCrudManager />
            </AdminSecretaireRoute>
          } />
          <Route path="secretaire/etudiants/:id/edit" element={
            <AdminSecretaireRoute>
              <EtudiantCrudManager />
            </AdminSecretaireRoute>
          } />
          <Route path="secretaire/etudiants/:id/view" element={
            <AdminSecretaireRoute>
              <EtudiantCrudManager />
            </AdminSecretaireRoute>
          } />
          <Route path="secretaire/etudiants/:etudiantId/conseiller" element={
            <AdminSecretaireRoute>
              <EtudiantConseillerManager />
            </AdminSecretaireRoute>
          } />
          <Route path="secretaire/etudiants/:mode/:id?" element={
            <AdminSecretaireRoute>
              <EtudiantCrudManager />
            </AdminSecretaireRoute>
          } />
          <Route path="secretaire/candidatures" element={
            <SecretaireRoute>
              <SecretaireCandidatures />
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
              <MessagerieSecretaire />
            </SecretaireRoute>
          } />
          <Route path="secretaire/notifications" element={
            <SecretaireRoute>
              <SecretaireNotificationsList />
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
              <DashboardNew />
            </AdminRoute>
          } />
          <Route path="admin/profil" element={
            <AdminRoute>
              <AdminProfile />
            </AdminRoute>
          } />
          <Route path="admin/utilisateurs" element={
            <AdminRoute>
              <AdminUsers />
            </AdminRoute>
          } />
          {/* Routes des étudiants - Nouveau système CRUD avancé */}
          <Route path="admin/etudiants" element={
            <AdminSecretaireRoute>
              <EtudiantsAdvancedList />
            </AdminSecretaireRoute>
          } />
          
          {/* Route de compatibilité pour l'ancienne liste */}
          <Route path="admin/etudiants/simple" element={
            <AdminSecretaireRoute>
              <AdminEtudiants />
            </AdminSecretaireRoute>
          } />
          
          {/* Routes CRUD pour gestion des étudiants */}
          <Route path="admin/etudiants/create" element={
            <AdminSecretaireRoute>
              <SimpleEtudiantCreation />
            </AdminSecretaireRoute>
          } />
          
          {/* Route pour le formulaire d'inscription complet */}
          <Route path="admin/etudiants/create-complet" element={
            <AdminSecretaireRoute>
              <EtudiantCrudManager />
            </AdminSecretaireRoute>
          } />
          
          <Route path="admin/etudiants/:id/edit" element={
            <AdminSecretaireRoute>
              <EtudiantCrudManager />
            </AdminSecretaireRoute>
          } />
          <Route path="admin/etudiants/:id/view" element={
            <AdminSecretaireRoute>
              <EtudiantCrudManager />
            </AdminSecretaireRoute>
          } />
          
          {/* Route pour la gestion des conseillers d'étudiants */}
          <Route path="admin/etudiants/:etudiantId/conseiller" element={
            <AdminSecretaireRoute>
              <EtudiantConseillerManager />
            </AdminSecretaireRoute>
          } />
          
          {/* Route de test pour les conseillers (temporaire) */}
          <Route path="admin/test-conseillers" element={
            <AdminSecretaireRoute>
              <ConseillerTestPage />
            </AdminSecretaireRoute>
          } />
          
          {/* Route générique pour le mode CRUD */}
          <Route path="admin/etudiants/:mode/:id?" element={
            <AdminSecretaireRoute>
              <EtudiantCrudManager />
            </AdminSecretaireRoute>
          } />
          
          {/* Redirection des anciennes routes vers les nouvelles */}
          <Route path="admin/etudiants/nouveau" element={<Navigate to="/admin/etudiants/create" replace />} />
          <Route path="admin/universites" element={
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
          
          <Route path="admin/messagerie" element={
            <AdminRoute>
              <MessagerieAdmin />
            </AdminRoute>
          } />
          
          <Route path="admin/notifications" element={
            <AdminRoute>
              <AdminNotificationsList />
            </AdminRoute>
          } />
          
           {/*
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
        <Route path="/unauthorized" element={<UnauthorizedPage />} />
        <Route path="*" element={<div>Page not found</div>} />
      </Routes>
    </Router>
  );
};

export default AppRouter;