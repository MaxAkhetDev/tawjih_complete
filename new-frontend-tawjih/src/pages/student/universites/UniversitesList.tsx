import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch } from '../../../store/store';
import { RootState } from '../../../store/store';
import { School, MapPin, DollarSign, Filter, Search } from 'lucide-react';
import { fetchUniversites, setFilters } from '../../../store/slices/universiteSlice';
import type {Universite} from '../../../services/universiteApi';



interface UniversiteCardProps {
  universite: Universite;
}

const UniversiteCard: React.FC<UniversiteCardProps> = ({ universite }) => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
    {/* Image placeholder ou logo si disponible */}
    <div className="w-full h-48 bg-gray-100 flex items-center justify-center text-gray-400 text-4xl">
      <School className="h-16 w-16" />
    </div>
    <div className="p-6">
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-lg font-semibold text-gray-900">{universite.nom_fr}</h3>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${universite.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
          {universite.status}
        </span>
      </div>
      <div className="flex items-center text-sm text-gray-600 mb-3">
        <MapPin className="h-4 w-4 mr-1" />
        {/* Ville non présente dans le type, à adapter si ajoutée */}
        {/* universite.ville */}
      </div>
      <div className="mb-2 text-sm text-gray-700">
        <span className="font-medium">Abréviation :</span> {universite.abr}
      </div>
      <div className="mb-2 text-sm text-gray-700">
        <span className="font-medium">Nom arabe :</span> {universite.nom_ar}
      </div>
      <div className="mb-2 text-sm text-gray-700">
        <span className="font-medium">Téléphone :</span> {universite.tel}
      </div>
      <div className="mb-2 text-sm text-gray-700">
        <span className="font-medium">Email :</span> {universite.email}
      </div>
      <div className="mb-2 text-sm text-gray-700">
        <span className="font-medium">Durée de formation :</span> {universite.duree_formation} ans
      </div>
      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center text-sm text-gray-600">
          <DollarSign className="h-4 w-4 mr-1" />
          {universite.tarif} DH/an
        </div>
        <div className="text-xs px-2 py-1 rounded bg-blue-50 text-blue-700">
          Internat : {String(universite.internat) === '1' || universite.internat === true ? 'Oui' : 'Non'}
        </div>
      </div>
    </div>
  </div>
);

const UniversitesList = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const { items, filters } = useSelector((state: RootState) => state.universite);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    dispatch(fetchUniversites());
  }, [dispatch]);

  const handleFilterChange = (key: string, value: string) => {
    dispatch(setFilters({ [key]: value }));
  };

  // Filter and search universities
  const filteredUniversites = (items as Universite[]).filter((universite) => {
    const matchesSearch = searchTerm === '' || 
      universite.nom_fr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      universite.nom_ar.toLowerCase().includes(searchTerm.toLowerCase()) ||
      universite.abr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      universite.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      universite.tel.toLowerCase().includes(searchTerm.toLowerCase());
    // Ajoute d'autres critères si besoin
    // Les filtres ville/type/specialite sont à désactiver ou adapter car non présents dans le type
    return matchesSearch;
  });

  // Get unique values for filters
  // Les filtres ville/type/specialite sont désactivés car non présents dans le type backend actuel
  // const villes = [...new Set(items.map(u => u.ville))];
  // const types = [...new Set(items.map(u => u.type))];
  // const specialites = [...new Set(items.flatMap(u => u.specialites))];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center">
          <School className="h-6 w-6 mr-2" />
          Universités
        </h1>
        <p className="text-gray-600">Découvrez les universités et leurs formations</p>
      </div>

      {/* Search uniquement */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Rechercher
        </label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Nom, abréviation, email, téléphone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-gray-600">
            {filteredUniversites.length} université(s) trouvée(s)
          </p>
          <button
            onClick={() => setSearchTerm('')}
            className="text-sm text-primary hover:text-primary-600 font-medium"
          >
            Réinitialiser la recherche
          </button>
        </div>
      </div>

      {/* Universities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUniversites.map((universite) => (
          <UniversiteCard key={universite.id} universite={universite} />
        ))}
      </div>

      {filteredUniversites.length === 0 && (
        <div className="text-center py-12">
          <School className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Aucune université trouvée
          </h3>
          <p className="text-gray-600">
            Essayez de modifier vos critères de recherche
          </p>
        </div>
      )}
    </div>
  );
};

export default UniversitesList;