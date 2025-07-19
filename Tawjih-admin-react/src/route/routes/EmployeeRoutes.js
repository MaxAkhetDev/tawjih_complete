import React from "react";
import { Route } from "react-router-dom";
import { useTranslation } from "react-i18next";

const EmployeeDashboard = () => {
  const { t } = useTranslation();
  return <h1>{t('Dashboard Employé')}</h1>;
};

const Placeholder = ({ title }) => <h1>{title}</h1>;

const EmployeeRoutes = (
  <>
    <Route path="/employee" element={<EmployeeDashboard />} />
    <Route path="/employee/etudiants" element={<Placeholder title="Etudiants" />} />
    <Route path="/employee/inscrire-etudiant" element={<Placeholder title="Inscrire Etudiant" />} />
    <Route path="/employee/candidatures" element={<Placeholder title="Candidatures" />} />
    <Route path="/employee/paiements" element={<Placeholder title="Paiements" />} />
    <Route path="/employee/calendrier" element={<Placeholder title="Calendrier" />} />
    <Route path="/employee/messagerie" element={<Placeholder title="Messagerie" />} />
    <Route path="/employee/rapports" element={<Placeholder title="Rapports" />} />
    <Route path="/employee/parametres" element={<Placeholder title="Parametres" />} />
  </>
);

export default EmployeeRoutes;