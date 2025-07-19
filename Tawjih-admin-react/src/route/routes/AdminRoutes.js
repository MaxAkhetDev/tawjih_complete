import React from "react";
import { Route } from "react-router-dom";
import AdminHomePage from "../../pages/Campaign";
import ListeEtudiant from "../../mes-composants/etudiants/listeEtudiant";
import DetailsEtudiant from "../../mes-composants/etudiants/detailsEtudiant";
import AddEtudiant from "../../mes-composants/etudiants/addEtudiant";
import AdminCandidatureManager from "../../mes-composants/candidatures/AdminCandidatureManager";
import ListeUsers from "../../mes-composants/users/ListeUsers";
import AjouterUser from "../../mes-composants/users/AjouterUser";
import ListeArticle from "../../mes-composants/articles/ListeArticle";
import DetailsArticle from "../../mes-composants/articles/DetailsArticle";
import AjouterArticle from "../../mes-composants/articles/AjouterArticle";
import ListeOffre from "../../mes-composants/offres/ListeOffre";
import DetailsOffre from "../../mes-composants/offres/DetailsOffre";
import AjouterOffre from "../../mes-composants/offres/AjouterOffre";
import ListeAbonnement from "../../mes-composants/abonnements/ListeAbonnement";
import Taches from "../../mes-composants/taches/Tache";
import ListeUniversites from "../../mes-composants/universities/ListeUniversites";
import AddOrEditUniversite from "../../mes-composants/universities/AddOrEditUniversite";

const Placeholder = ({ title }) => <h1>{title}</h1>;

const AdminRoutes = (
  <>
    <Route path="/admin" element={<AdminHomePage />} />
    <Route path="liste_etudiants">
      <Route index element={<ListeEtudiant />} />
      <Route path="details/:param" element={<DetailsEtudiant />} />
    </Route>
    <Route path="ajouter_etudiant" element={<AddEtudiant />} />
    <Route path="etudiants" element={<ListeEtudiant />} />
    <Route path="/etudiants/candidatures/:etudiantId/" element={<AdminCandidatureManager />} />
    <Route path="utilisateurs" element={<ListeUsers />} />
    <Route path="ajouter_utilisateur" element={<AjouterUser />} />
    <Route path="/admin/valider-inscriptions" element={<Placeholder title="Valider Inscriptions" />} />
    <Route path="articles">
      <Route index element={<ListeArticle />} />
      <Route path="details_article/:id" element={<DetailsArticle />} />
    </Route>
    <Route path="ajouter_article" element={<AjouterArticle />} />
    <Route path="/admin/notifications-groupees" element={<Placeholder title="Notifications Groupées" />} />
    <Route path="/admin/candidatures" element={<Placeholder title="Candidatures" />} />
    <Route path="/admin/exporter-donnees" element={<Placeholder title="Exporter Données" />} />
    <Route path="offres">
      <Route index element={<ListeOffre />} />
      <Route path="details_offre/:id" element={<DetailsOffre />} />
    </Route>
    <Route path="ajouter_offre" element={<AjouterOffre />} />
    <Route path="abonnements" element={<ListeAbonnement />} />
    <Route path="/admin/configurer-offres" element={<Placeholder title="Configurer Offres" />} />
    <Route path="/admin/suivi-financier" element={<Placeholder title="Suivi Financier" />} />
    <Route path="/admin/rapports" element={<Placeholder title="Rapports" />} />
    <Route path="/admin/historique-actions" element={<Placeholder title="Historique Actions" />} />
    <Route path="/admin/conformite-rgpd" element={<Placeholder title="Conformité RGPD" />} />
    <Route path="/admin/passerelles-paiement" element={<Placeholder title="Passerelles Paiement" />} />
    <Route path="/admin/langues-modeles" element={<Placeholder title="Langues Modèles" />} />
    <Route path="taches" element={<Taches />} />
    <Route path="/universites" element={<ListeUniversites />} />
    <Route path="/universites/ajouter" element={<AddOrEditUniversite />} />
    <Route path="/universites/modifier/:id" element={<AddOrEditUniversite />} />
  </>
);

export default AdminRoutes;