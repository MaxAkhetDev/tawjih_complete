// @ts-nocheck
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { School, MapPin, DollarSign, Filter, Search } from 'lucide-react';
import { fetchUniversites, setFilters } from '../../../store/slices/universiteSlice';

const UniversiteCard = ({ universite }) => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
    <img 
      src={universite.image} 
      alt={universite.nom}
      className="w-full h-48 object-cover"
    />
    <div className="p-6">
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-lg font-semibold text-gray-900">{universite.nom}</h3>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          universite.type === 'Publique' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
        }`}>
          {universite.type}
        </span>
      </div>
      
      <div className="flex items-center text-sm text-gray-600 mb-3">
        <MapPin className="h-4 w-4 mr-1" />
        {universite.ville}
      </div>
      
      <p className="text-sm text-gray-700 mb-4">{universite.description}</p>
      
      <div className="mb-4">
        <h4 className="text-sm font-medium text-gray-900 mb-2">Spécialités</h4>
        <div className="flex flex-wrap gap-1">
          {universite.specialites.slice(0, 3).map((spec, index) => (
            <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
              {spec}
            </span>
          ))}
          {universite.specialites.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
              +{universite.specialites.length - 3}
            </span>
          )}
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center text-sm text-gray-600">
          <DollarSign className="h-4 w-4 mr-1" />
          {universite.fraisInscription} DH/an
        </div>
        <button className="px-4 py-2 bg-primary text-white text-sm rounded-md hover:bg-primary-600 transition-colors">
          Voir détails
        </button>
      </div>
    </div>
  </div>
);

const UniversitesList = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { items, filters } = useSelector(state => state.universite);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    dispatch(fetchUniversites());
  }, [dispatch]);

  const handleFilterChange = (key, value) => {
    dispatch(setFilters({ [key]: value }));
  };

  // Filter and search universities
  const filteredUniversites = items.filter(universite => {
    const matchesSearch = searchTerm === '' || 
      universite.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      universite.ville.toLowerCase().includes(searchTerm.toLowerCase()) ||
      universite.specialites.some(spec => spec.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesVille = filters.ville === '' || universite.ville === filters.ville;
    const matchesType = filters.type === '' || universite.type === filters.type;
    const matchesSpecialite = filters.specialite === '' || 
      universite.specialites.includes(filters.specialite);

    return matchesSearch && matchesVille && matchesType && matchesSpecialite;
  });

  // Get unique values for filters
  const villes = [...new Set(items.map(u => u.ville))];
  const types = [...new Set(items.map(u => u.type))];
  const specialites = [...new Set(items.flatMap(u => u.specialites))];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center">
          <School className="h-6 w-6 mr-2" />
          Universités
        </h1>
        <p className="text-gray-600">Découvrez les universités et leurs formations</p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Rechercher
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Nom, ville, spécialité..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Ville
            </label>
            <select
              value={filters.ville}
              onChange={(e) => handleFilterChange('ville', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="">Toutes les villes</option>
              {villes.map(ville => (
                <option key={ville} value={ville}>{ville}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Type
            </label>
            <select
              value={filters.type}
              onChange={(e) => handleFilterChange('type', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="">Tous les types</option>
              {types.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Spécialité
            </label>
            <select
              value={filters.specialite}
              onChange={(e) => handleFilterChange('specialite', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="">Toutes les spécialités</option>
              {specialites.map(spec => (
                <option key={spec} value={spec}>{spec}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-gray-600">
            {filteredUniversites.length} université(s) trouvée(s)
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              dispatch(setFilters({ ville: '', type: '', specialite: '' }));
            }}
            className="text-sm text-primary hover:text-primary-600 font-medium"
          >
            Réinitialiser les filtres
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