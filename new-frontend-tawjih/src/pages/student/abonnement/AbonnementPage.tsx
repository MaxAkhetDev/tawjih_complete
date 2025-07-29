// @ts-nocheck
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Check, Crown, Star, CreditCard } from 'lucide-react';
import { fetchOffres, selectOffre } from '../../../store/slices/offreSlice';
import { createAbonnement } from '../../../store/slices/abonnementSlice';

const OfferCard = ({ offer, isSelected, onSelect, isPopular }) => (
  <div className={`relative bg-white rounded-lg border-2 p-6 transition-all duration-200 ${
    isSelected 
      ? 'border-primary shadow-lg transform scale-105' 
      : isPopular 
      ? 'border-accent shadow-md' 
      : 'border-gray-200 hover:border-gray-300'
  }`}>
    {isPopular && (
      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
        <span className="bg-accent text-white px-3 py-1 rounded-full text-xs font-medium flex items-center">
          <Star className="h-3 w-3 mr-1" />
          Populaire
        </span>
      </div>
    )}
    
    <div className="text-center mb-6">
      <div className="flex items-center justify-center mb-2">
        {offer.nom === 'VIP' && <Crown className="h-6 w-6 text-accent mr-2" />}
        <h3 className="text-xl font-bold text-gray-900">{offer.nom}</h3>
      </div>
      <div className="text-3xl font-bold text-primary mb-1">
        {offer.prix} DH
      </div>
      <p className="text-sm text-gray-600">par an</p>
    </div>

    <ul className="space-y-3 mb-6">
      {offer.fonctionnalites.map((feature, index) => (
        <li key={index} className="flex items-start">
          <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
          <span className="text-sm text-gray-700">{feature}</span>
        </li>
      ))}
    </ul>

    <button
      onClick={() => onSelect(offer)}
      className={`w-full py-3 px-4 rounded-md font-medium transition-colors ${
        isSelected
          ? 'bg-primary text-white'
          : isPopular
          ? 'bg-accent text-white hover:bg-accent-600'
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
      }`}
    >
      {isSelected ? 'Sélectionné' : 'Choisir ce plan'}
    </button>
  </div>
);

const AbonnementPage = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items: offers } = useSelector(state => state.offre);
  const { selectedOffre } = useSelector(state => state.offre);
  const { currentAbonnement } = useSelector(state => state.abonnement);
  const { user } = useSelector(state => state.auth);
  const { userOverride } = useSelector(state => state.test);
  const [showPayment, setShowPayment] = useState(false);

  // Utiliser l'override de test si disponible, sinon l'utilisateur réel
  const currentUser = userOverride || user;

  useEffect(() => {
    dispatch(fetchOffres());
    
    // Stocker l'intention d'abonnement quand l'utilisateur accède à cette page
    // Cela permettra de revenir ici après l'inscription si elle est incomplète
    sessionStorage.setItem('subscription_intent', 'true');
  }, [dispatch]);

  const handleSelectOffer = (offer) => {
    dispatch(selectOffre(offer));
    setShowPayment(true);
  };

  const handleSubscribe = async () => {
    if (selectedOffre) {
      try {
        await dispatch(createAbonnement({
          offreId: selectedOffre.id,
          montant: selectedOffre.prix,
          methodePaiement: 'Carte bancaire'
        })).unwrap();
        setShowPayment(false);
        alert('Abonnement souscrit avec succès !');
      } catch (error) {
        console.error('Error creating subscription:', error);
      }
    }
  };

  if (showPayment && selectedOffre) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <CreditCard className="h-6 w-6 mr-2" />
            Finaliser l'abonnement
          </h1>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Récapitulatif de la commande</h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <span>Plan {selectedOffre.nom}</span>
                <span className="font-medium">{selectedOffre.prix} DH</span>
              </div>
              <div className="flex justify-between items-center text-sm text-gray-600">
                <span>Durée: {selectedOffre.duree} an</span>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h4 className="text-md font-medium mb-3">Informations de paiement</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Numéro de carte
                </label>
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Date d'expiration
                  </label>
                  <input
                    type="text"
                    placeholder="MM/AA"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Code de sécurité
                  </label>
                  <input
                    type="text"
                    placeholder="123"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={() => setShowPayment(false)}
              className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              Retour
            </button>
            <button
              onClick={handleSubscribe}
              className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors"
            >
              Confirmer l'abonnement
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Choisissez votre plan d'abonnement
        </h1>
        <p className="text-lg text-gray-600">
          Sélectionnez le plan qui correspond le mieux à vos besoins
        </p>
      </div>

      {/* Current Subscription */}
      {currentAbonnement && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium text-green-900">
                Abonnement actuel
              </h3>
              <p className="text-sm text-green-700">
                Votre abonnement expire le {new Date(currentAbonnement.dateFin).toLocaleDateString('fr-FR')}
              </p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold text-green-900">
                {currentAbonnement.montant} DH
              </span>
              <p className="text-sm text-green-700">par an</p>
            </div>
          </div>
        </div>
      )}

      {/* Offer Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {offers.map((offer) => (
          <OfferCard
            key={offer.id}
            offer={offer}
            isSelected={selectedOffre?.id === offer.id}
            onSelect={handleSelectOffer}
            isPopular={offer.populaire}
          />
        ))}
      </div>

      {/* Features Comparison */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
          Comparaison détaillée des fonctionnalités
        </h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4">Fonctionnalité</th>
                {offers.map((offer) => (
                  <th key={offer.id} className="text-center py-3 px-4">
                    {offer.nom}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="py-3 px-4 font-medium">Profil étudiant complet</td>
                <td className="text-center py-3 px-4"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
                <td className="text-center py-3 px-4"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
                <td className="text-center py-3 px-4"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4 font-medium">Candidatures par mois</td>
                <td className="text-center py-3 px-4">5</td>
                <td className="text-center py-3 px-4">Illimitées</td>
                <td className="text-center py-3 px-4">Illimitées</td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4 font-medium">Support prioritaire</td>
                <td className="text-center py-3 px-4">-</td>
                <td className="text-center py-3 px-4"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
                <td className="text-center py-3 px-4"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
              </tr>
              <tr className="border-b">
                <td className="py-3 px-4 font-medium">Conseiller personnel</td>
                <td className="text-center py-3 px-4">-</td>
                <td className="text-center py-3 px-4"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
                <td className="text-center py-3 px-4"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">Assistance 24/7</td>
                <td className="text-center py-3 px-4">-</td>
                <td className="text-center py-3 px-4">-</td>
                <td className="text-center py-3 px-4"><Check className="h-5 w-5 text-green-500 mx-auto" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AbonnementPage;