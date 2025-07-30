import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Check, User, Users, GraduationCap, Plus } from 'lucide-react';
import { finalizeInscription } from '../../store/slices/inscriptionSlice';
import { FormStepProps } from '../../models/Etudiant';
import { RootState, AppDispatch } from '../../store';

interface ConfirmationStepProps extends FormStepProps {
  data: any;
}

const ConfirmationStep: React.FC<ConfirmationStepProps> = ({
  data,
  onPrevious
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const { 
    personalInfo, 
    parentInfo, 
    tuteurInfo, 
    baccalaureatInfo, 
    supplementaryInfo,
    etudiantId,
    stepLoading,
    isCompleted
  } = useSelector((state: RootState) => state.inscription);

  const [acceptTerms, setAcceptTerms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFinalSubmit = async () => {
    if (!acceptTerms) {
      alert('Vous devez accepter les conditions générales pour finaliser votre inscription.');
      return;
    }

    try {
      setIsSubmitting(true);
      const result = await dispatch(finalizeInscription()).unwrap();
      
      if (result) {
        alert('Votre inscription a été finalisée avec succès !');
      }
    } catch (error) {
      console.error('Erreur lors de la finalisation:', error);
      alert('Une erreur est survenue lors de la finalisation de votre inscription.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  const isLoading = stepLoading[5] || false;

  if (isCompleted) {
    return (
      <div className="bg-white p-6 rounded-lg border border-gray-200 text-center">
        <div className="mx-auto flex items-center justify-center w-12 h-12 rounded-full bg-green-100 mb-4">
          <Check className="w-6 h-6 text-green-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Inscription finalisée avec succès !
        </h3>
        <p className="text-gray-600 mb-4">
          Votre demande d'inscription a été soumise. Vous recevrez une confirmation par email.
        </p>
        <p className="text-sm text-gray-500">
          Numéro de candidature : <span className="font-mono font-semibold">#{etudiantId}</span>
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200">
      <h3 className="text-lg font-semibold mb-6">Récapitulatif et confirmation</h3>
      
      <div className="space-y-6">
        {/* Informations personnelles */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center mb-3">
            <User className="w-5 h-5 text-primary mr-2" />
            <h4 className="text-md font-medium text-gray-700">Informations personnelles</h4>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div>
              <span className="font-medium">Nom complet :</span>
              <span className="ml-2">{personalInfo?.nom} {personalInfo?.prenom}</span>
            </div>
            <div>
              <span className="font-medium">Nom complet (arabe) :</span>
              <span className="ml-2">{personalInfo?.nom_ar} {personalInfo?.prenom_ar}</span>
            </div>
            <div>
              <span className="font-medium">CNE :</span>
              <span className="ml-2">{personalInfo?.cne}</span>
            </div>
            <div>
              <span className="font-medium">CIN :</span>
              <span className="ml-2">{personalInfo?.cin}</span>
            </div>
            <div>
              <span className="font-medium">Date de naissance :</span>
              <span className="ml-2">{formatDate(personalInfo?.date_naissance || '')}</span>
            </div>
            <div>
              <span className="font-medium">Genre :</span>
              <span className="ml-2">{personalInfo?.genre}</span>
            </div>
            <div>
              <span className="font-medium">Lieu de naissance :</span>
              <span className="ml-2">{personalInfo?.lieu_naissance_fr}</span>
            </div>
            <div>
              <span className="font-medium">Ville :</span>
              <span className="ml-2">{personalInfo?.ville_fr}</span>
            </div>
            <div>
              <span className="font-medium">Email :</span>
              <span className="ml-2">{personalInfo?.email}</span>
            </div>
            <div>
              <span className="font-medium">Téléphone :</span>
              <span className="ml-2">{personalInfo?.tel}</span>
            </div>
          </div>
        </div>

        {/* Informations des parents */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center mb-3">
            <Users className="w-5 h-5 text-primary mr-2" />
            <h4 className="text-md font-medium text-gray-700">Informations des parents</h4>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div>
              <span className="font-medium">Père :</span>
              <span className="ml-2">{parentInfo?.nom_pere} {parentInfo?.prenom_pere}</span>
            </div>
            <div>
              <span className="font-medium">Profession du père :</span>
              <span className="ml-2">{parentInfo?.profession_pere}</span>
            </div>
            <div>
              <span className="font-medium">Mère :</span>
              <span className="ml-2">{parentInfo?.nom_mere} {parentInfo?.prenom_mere}</span>
            </div>
            <div>
              <span className="font-medium">Profession de la mère :</span>
              <span className="ml-2">{parentInfo?.profession_mere}</span>
            </div>
          </div>
        </div>

        {/* Informations du tuteur */}
        {tuteurInfo && (
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center mb-3">
              <User className="w-5 h-5 text-primary mr-2" />
              <h4 className="text-md font-medium text-gray-700">Informations du tuteur</h4>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div>
                <span className="font-medium">Tuteur :</span>
                <span className="ml-2">{tuteurInfo.tuteur_nom} {tuteurInfo.tuteur_prenom}</span>
              </div>
              <div>
                <span className="font-medium">Relation :</span>
                <span className="ml-2">{tuteurInfo.tuteur_relation}</span>
              </div>
              <div>
                <span className="font-medium">Téléphone :</span>
                <span className="ml-2">{tuteurInfo.tuteur_tel}</span>
              </div>
              <div>
                <span className="font-medium">Profession :</span>
                <span className="ml-2">{tuteurInfo.tuteur_profession}</span>
              </div>
            </div>
          </div>
        )}

        {/* Informations du Baccalauréat */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center mb-3">
            <GraduationCap className="w-5 h-5 text-primary mr-2" />
            <h4 className="text-md font-medium text-gray-700">Informations du Baccalauréat</h4>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            {/* Mention: show if exists in baccalaureatInfo, fallback to mention_bac */}
            {typeof (baccalaureatInfo as any).mention === 'string' && (baccalaureatInfo as any).mention.trim() !== '' ? (
              <div>
                <span className="font-medium">Mention :</span>
                <span className="ml-2">{(baccalaureatInfo as any).mention}</span>
              </div>
            ) : typeof (baccalaureatInfo as any).mention_bac === 'string' && (baccalaureatInfo as any).mention_bac.trim() !== '' ? (
              <div>
                <span className="font-medium">Mention :</span>
                <span className="ml-2">{(baccalaureatInfo as any).mention_bac}</span>
              </div>
            ) : null}
            {typeof (baccalaureatInfo as any).annee_1bac === 'string' || typeof (baccalaureatInfo as any).annee_1bac === 'number' ? (
              <div>
                <span className="font-medium">Année 1ère Bac :</span>
                <span className="ml-2">{(baccalaureatInfo as any).annee_1bac}</span>
              </div>
            ) : null}
            {typeof (baccalaureatInfo as any).annee_2bac === 'string' || typeof (baccalaureatInfo as any).annee_2bac === 'number' ? (
              <div>
                <span className="font-medium">Année 2ème Bac :</span>
                <span className="ml-2">{(baccalaureatInfo as any).annee_2bac}</span>
              </div>
            ) : null}
            {typeof (baccalaureatInfo as any).filiere_1bac === 'string' && (baccalaureatInfo as any).filiere_1bac.trim() !== '' ? (
              <div>
                <span className="font-medium">Filière 1ère Bac :</span>
                <span className="ml-2">{(baccalaureatInfo as any).filiere_1bac}</span>
              </div>
            ) : null}
            {typeof (baccalaureatInfo as any).filiere_2bac === 'string' && (baccalaureatInfo as any).filiere_2bac.trim() !== '' ? (
              <div>
                <span className="font-medium">Filière 2ème Bac :</span>
                <span className="ml-2">{(baccalaureatInfo as any).filiere_2bac}</span>
              </div>
            ) : null}
            {typeof (baccalaureatInfo as any).etab_nom_1bac === 'string' && (baccalaureatInfo as any).etab_nom_1bac.trim() !== '' ? (
              <div>
                <span className="font-medium">Établissement 1ère Bac :</span>
                <span className="ml-2">{(baccalaureatInfo as any).etab_nom_1bac}</span>
              </div>
            ) : null}
            {typeof (baccalaureatInfo as any).etab_nom_2bac === 'string' && (baccalaureatInfo as any).etab_nom_2bac.trim() !== '' ? (
              <div>
                <span className="font-medium">Établissement 2ème Bac :</span>
                <span className="ml-2">{(baccalaureatInfo as any).etab_nom_2bac}</span>
              </div>
            ) : null}
            {typeof (baccalaureatInfo as any).etab_adresse === 'string' && (baccalaureatInfo as any).etab_adresse.trim() !== '' ? (
              <div>
                <span className="font-medium">Adresse établissement :</span>
                <span className="ml-2">{(baccalaureatInfo as any).etab_adresse}</span>
              </div>
            ) : null}
            {typeof (baccalaureatInfo as any).bac_type === 'string' && (baccalaureatInfo as any).bac_type.trim() !== '' ? (
              <div>
                <span className="font-medium">Type Bac :</span>
                <span className="ml-2">{(baccalaureatInfo as any).bac_type}</span>
              </div>
            ) : null}
            {typeof (baccalaureatInfo as any).moy_regional === 'number' && (baccalaureatInfo as any).moy_regional !== null ? (
              <div>
                <span className="font-medium">Moyenne régionale :</span>
                <span className="ml-2">{(baccalaureatInfo as any).moy_regional}</span>
              </div>
            ) : null}
            {typeof (baccalaureatInfo as any).moy_bac === 'number' && (baccalaureatInfo as any).moy_bac !== null ? (
              <div>
                <span className="font-medium">Moyenne Bac :</span>
                <span className="ml-2">{(baccalaureatInfo as any).moy_bac}</span>
              </div>
            ) : null}
          </div>
        </div>

        {/* Informations complémentaires */}
        <div className="border border-gray-200 rounded-lg p-4">
          <div className="flex items-center mb-3">
            <Plus className="w-5 h-5 text-primary mr-2" />
            <h4 className="text-md font-medium text-gray-700">Informations complémentaires</h4>
          </div>
          
          <div className="space-y-2 text-sm">
            <div>
              <span className="font-medium">Type de logement :</span>
              <span className="ml-2">{supplementaryInfo?.type_logement}</span>
            </div>
            {supplementaryInfo?.handicap && (
              <div>
                <span className="font-medium">Situation de handicap :</span>
                <span className="ml-2">{supplementaryInfo.type_handicap}</span>
              </div>
            )}
            {supplementaryInfo?.boursier && (
              <div>
                <span className="font-medium">Bénéficiaire de bourse :</span>
                <span className="ml-2">{supplementaryInfo.type_bourse}</span>
              </div>
            )}
            {supplementaryInfo?.pratique_sport && (
              <div>
                <span className="font-medium">Pratique sportive :</span>
                <span className="ml-2">{supplementaryInfo.type_sport} ({supplementaryInfo.niveau_sport})</span>
              </div>
            )}
            {supplementaryInfo?.motivation && (
              <div>
                <span className="font-medium">Motivation :</span>
                <div className="ml-2 mt-1 p-2 bg-gray-50 rounded text-xs">
                  {supplementaryInfo.motivation}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Conditions générales */}
        <div className="border border-gray-200 rounded-lg p-4">
          <h4 className="text-md font-medium text-gray-700 mb-3">Conditions générales</h4>
          
          <div className="bg-gray-50 p-3 rounded text-sm text-gray-600 mb-4 max-h-32 overflow-y-auto">
            <p className="mb-2">
              En soumettant cette demande d'inscription, je certifie que :
            </p>
            <ul className="list-disc list-inside space-y-1">
              <li>Toutes les informations fournies sont exactes et complètes</li>
              <li>Je m'engage à fournir tous les documents justificatifs demandés</li>
              <li>Je comprends que toute fausse déclaration peut entraîner l'annulation de mon inscription</li>
              <li>J'accepte les conditions d'admission de l'établissement</li>
              <li>J'autorise le traitement de mes données personnelles dans le cadre de cette inscription</li>
            </ul>
          </div>

          <label className="flex items-start space-x-2">
            <input
              type="checkbox"
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
              className="mt-1 rounded border-gray-300 text-primary focus:border-primary focus:ring focus:ring-primary focus:ring-opacity-50"
            />
            <span className="text-sm text-gray-700">
              J'accepte les conditions générales et certifie l'exactitude des informations fournies *
            </span>
          </label>
        </div>

        {/* Boutons de navigation */}
        <div className="flex justify-between">
          <button
            type="button"
            onClick={onPrevious}
            className="px-6 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors"
          >
            Précédent
          </button>
          
          <button
            onClick={handleFinalSubmit}
            disabled={!acceptTerms || isSubmitting || isLoading}
            className="px-8 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
          >
            {isSubmitting || isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Finalisation...</span>
              </>
            ) : (
              <>
                <Check className="w-4 h-4" />
                <span>Finaliser l'inscription</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationStep;
