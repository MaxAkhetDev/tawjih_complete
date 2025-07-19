import React from "react";
import { Route } from "react-router-dom";
import EtudiantDashboard from "../../mes-composants/client/dashboard/EtdDashboard";
import MesInformations from "../../mes-composants/client/profile/MesInformations";
import Inscription from "../../mes-composants/client/etudiants/Inscription";
import MesCandidatures from "../../mes-composants/client/candidatures/MesCandidatures";
import CandidatureManager from "../../mes-composants/client/candidatures/CandidatureManager";
import EtdListeAbonnement from "../../mes-composants/client/abonnements/EtdListeAbonnement";
import CalendrierEtudiant from "../../mes-composants/client/calendrier/CalendrierEtudiant";

const Placeholder = ({ title }) => <h1>{title}</h1>;

const EtudiantRoutes = (
  <>
    <Route path="/etudiant" element={<EtudiantDashboard />} />
    <Route path="/etudiant/informations" element={<MesInformations />} />
    <Route path="/etudiant/documents" element={<Placeholder title="Documents" />} />
    <Route path="/etudiant/progression" element={<Placeholder title="Progression" />} />
    <Route path="/etudiant/inscription" element={<Inscription />} />
    <Route path="/etudiant/candidatures" element={<MesCandidatures />} />
    <Route path="/etudiant/nouvelle-candidature" element={<CandidatureManager />} />
    <Route path="/etudiant/modifier_candidatures" element={<CandidatureManager />} />
    <Route path="/etudiant/abonnements" element={<EtdListeAbonnement />} />
    <Route path="/etudiant/calendrier" element={<CalendrierEtudiant />} />
    <Route path="/etudiant/messagerie" element={<Placeholder title="Messagerie" />} />
    <Route path="/etudiant/paiements" element={<Placeholder title="Paiements" />} />
    <Route path="/etudiant/aide" element={<Placeholder title="Aide" />} />
    <Route path="/etudiant/parametres/langue" element={<Placeholder title="Langue" />} />
    <Route path="/etudiant/parametres/notifications" element={<Placeholder title="Notifications" />} />
    <Route path="/etudiant/parametres/securite" element={<Placeholder title="Sécurité" />} />
  </>
);

export default EtudiantRoutes;