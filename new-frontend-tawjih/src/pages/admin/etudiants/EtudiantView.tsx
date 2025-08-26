import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit, User, Users, Phone, Mail, MapPin, FileText, Calendar, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card';
import { Button } from '../../../components/ui/Button';
import { adminEtudiantApi, EtudiantWithRelations } from '../../../services/adminEtudiantApi';
import { NotificationToast } from '../../../components/ui/NotificationToast';

const EtudiantView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [etudiant, setEtudiant] = useState<EtudiantWithRelations | null>(null);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    if (id) {
      loadEtudiantData(id);
    }
  }, [id]);

  const loadEtudiantData = async (etudiantId: string) => {
    setLoading(true);
    try {
      const data = await adminEtudiantApi.fetchById(etudiantId);
      setEtudiant(data);
    } catch (error: any) {
      setNotification({
        type: 'error',
        message: 'Erreur lors du chargement des données de l\'étudiant'
      });
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  if (loading) {
    return (
      <div className="container mx-auto py-6 px-4">
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <span className="ml-2">Chargement...</span>
        </div>
      </div>
    );
  }

  if (!etudiant) {
    return (
      <div className="container mx-auto py-6 px-4">
        <Card>
          <CardContent className="text-center py-8">
            <p className="text-gray-500">Étudiant non trouvé</p>
            <Button 
              onClick={() => navigate('/admin/etudiants')}
              className="mt-4"
            >
              Retour à la liste
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-6 px-4">
      {/* En-tête */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {etudiant.nom} {etudiant.prenom}
          </h1>
          <p className="text-gray-600 mt-1">
            CIN: {etudiant.cin} • CNE: {etudiant.cne}
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => navigate('/admin/etudiants')}
            className="flex items-center gap-2"
          >
            <ArrowLeft size={16} />
            Retour à la liste
          </Button>
          <Button
            onClick={() => navigate(`/admin/etudiants/edit/${etudiant.id}`)}
            className="flex items-center gap-2"
          >
            <Edit size={16} />
            Modifier
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Informations personnelles */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User size={20} />
              Informations personnelles
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-500">Nom complet</label>
              <p className="text-sm">{etudiant.nom} {etudiant.prenom}</p>
              <p className="text-sm text-gray-600">{etudiant.nom_ar} {etudiant.prenom_ar}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Genre</label>
              <p className="text-sm capitalize">{etudiant.genre}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Date de naissance</label>
              <p className="text-sm">{formatDate(etudiant.date_naissance)}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Lieu de naissance</label>
              <p className="text-sm">{etudiant.lieu_naissance_fr}</p>
              <p className="text-sm text-gray-600">{etudiant.lieu_naissance_ar}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Documents</label>
              <p className="text-sm">CIN: {etudiant.cin}</p>
              <p className="text-sm">CNE: {etudiant.cne}</p>
              <p className="text-sm">Validité CIN: {formatDate(etudiant.dfv_cin)}</p>
            </div>
          </CardContent>
        </Card>

        {/* Informations de contact */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone size={20} />
              Contact
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                <Mail size={14} />
                Emails
              </label>
              <p className="text-sm">{etudiant.email}</p>
              {etudiant.email_aca && (
                <p className="text-sm text-gray-600">Académique: {etudiant.email_aca}</p>
              )}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                <Phone size={14} />
                Téléphones
              </label>
              <p className="text-sm">Principal: {etudiant.tel}</p>
              {etudiant.tel_fixe && <p className="text-sm">Fixe: {etudiant.tel_fixe}</p>}
              {etudiant.tel_sec && <p className="text-sm">Secondaire: {etudiant.tel_sec}</p>}
              {etudiant.tel_verf && <p className="text-sm">Vérification: {etudiant.tel_verf}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                <MapPin size={14} />
                Adresse
              </label>
              <p className="text-sm">{etudiant.ville_fr}</p>
              <p className="text-sm text-gray-600">{etudiant.ville_ar}</p>
              <p className="text-sm mt-1">{etudiant.adresse_fr}</p>
              <p className="text-sm text-gray-600">{etudiant.adresse_ar}</p>
              <p className="text-sm">Code postal: {etudiant.code_postale}</p>
            </div>
          </CardContent>
        </Card>

        {/* Informations complémentaires */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText size={20} />
              Informations complémentaires
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-500">Physique</label>
              <p className="text-sm">Poids: {etudiant.taille_poids} kg</p>
              <p className="text-sm">Taille: {etudiant.taille_longueure} cm</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-500">Administratif</label>
              <p className="text-sm">Couverture médicale: {etudiant.couverture_medicale}</p>
              <p className="text-sm">
                Carte postale: {etudiant.carte_postal ? 'Oui' : 'Non'}
              </p>
              <p className="text-sm">
                Compte bancaire: {etudiant.compte_bancaire ? 'Oui' : 'Non'}
              </p>
              <p className="text-sm">ID Digital CS: {etudiant.identifiant_digitale_cs}</p>
            </div>
            {etudiant.handicap && (
              <div>
                <label className="text-sm font-medium text-gray-500">Handicap</label>
                <p className="text-sm">{etudiant.handicap}</p>
              </div>
            )}
            <div>
              <label className="text-sm font-medium text-gray-500 flex items-center gap-1">
                <Calendar size={14} />
                Dates importantes
              </label>
              <p className="text-sm">Création: {formatDate(etudiant.date_creation || etudiant.created_at || '')}</p>
              {etudiant.updated_at && (
                <p className="text-sm">Dernière modif: {formatDate(etudiant.updated_at)}</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Relations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Parents */}
        {etudiant.parentmps && etudiant.parentmps.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users size={20} />
                Parents ({etudiant.parentmps.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {etudiant.parentmps.map((parent: any, index: number) => (
                  <div key={index} className="border-b pb-2 last:border-b-0">
                    <p className="font-medium">{parent.nom_pere || parent.nom_mere} {parent.prenom_pere || parent.prenom_mere}</p>
                    <p className="text-sm text-gray-600">{parent.profession_pere || parent.profession_mere}</p>
                    <p className="text-sm">{parent.tel_pere || parent.tel_mere}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Tuteur */}
        {etudiant.tuteur && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User size={20} />
                Tuteur
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="font-medium">{etudiant.tuteur.tuteur_nom} {etudiant.tuteur.tuteur_prenom}</p>
                <p className="text-sm text-gray-600">{etudiant.tuteur.tuteur_profession}</p>
                <p className="text-sm">{etudiant.tuteur.tuteur_tel}</p>
                <p className="text-sm">Relation: {etudiant.tuteur.tuteur_relation}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Baccalauréat */}
        {etudiant.baccalaureats && etudiant.baccalaureats.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award size={20} />
                Baccalauréat ({etudiant.baccalaureats.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {etudiant.baccalaureats.map((bac: any, index: number) => (
                  <div key={index} className="border-b pb-2 last:border-b-0">
                    <p className="font-medium">Type: {bac.bac_type}</p>
                    <p className="text-sm">Moyenne régionale: {bac.moy_regional}</p>
                    <p className="text-sm">Établissement: {bac.etab_nom_2bac}</p>
                    <p className="text-sm">Filière: {bac.filiere_2bac}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Conseiller */}
        {etudiant.conseiller && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User size={20} />
                Conseiller assigné
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="font-medium">{etudiant.conseiller.name}</p>
                <p className="text-sm text-gray-600">{etudiant.conseiller.email}</p>
                <p className="text-sm">Rôle: {etudiant.conseiller.role}</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Notifications */}
      {notification && (
        <NotificationToast
          type={notification.type}
          message={notification.message}
          onClose={() => setNotification(null)}
        />
      )}
    </div>
  );
};

export default EtudiantView;
