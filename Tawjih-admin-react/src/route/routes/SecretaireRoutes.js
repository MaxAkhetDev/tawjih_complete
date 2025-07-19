import React from "react";
import { Route } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ListeEtudiant from "../../mes-composants/etudiants/listeEtudiant";
import ReassignerEtudiantsPage from "../../pages/secretaire/reassigner-etudiants";

const SecretaireDashboard = () => {
  const { t } = useTranslation();
  return <h1>{t('Dashboard Secrétaire')}</h1>;
};

const Placeholder = ({ title }) => <h1>{title}</h1>;

const SecretaireRoutes = (
  <>
    <Route path="/secretaire" element={<SecretaireDashboard />} />
    <Route path="/secretaire/etudiants" element={<ListeEtudiant />} />
    <Route path="/secretaire/reassigner-etudiants" element={<ReassignerEtudiantsPage />} />
    <Route path="/secretaire/candidatures" element={<Placeholder title="Candidatures" />} />
    <Route path="/secretaire/paiements" element={<Placeholder title="Paiements" />} />
    <Route path="/secretaire/calendrier" element={<Placeholder title="Calendrier" />} />
    <Route path="/secretaire/messagerie" element={<Placeholder title="Messagerie" />} />
    <Route path="/secretaire/parametres" element={<Placeholder title="Parametres" />} />
  </>
);

export default SecretaireRoutes;