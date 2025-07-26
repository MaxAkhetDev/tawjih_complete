// @ts-nocheck
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { CreditCard, Download, Eye } from 'lucide-react';
import DataTable from '../../../components/ui/DataTable.tsx';
import StatusBadge from '../../../components/ui/StatusBadge.tsx';
import { fetchPaiements } from '../../../store/slices/paiementSlice';

const PaiementsList = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { items, loading } = useSelector(state => state.paiement);

  useEffect(() => {
    dispatch(fetchPaiements());
  }, [dispatch]);

  const columns = [
    { key: 'reference', label: 'Référence', sortable: true },
    { key: 'description', label: 'Description', sortable: true },
    { key: 'montant', label: 'Montant', sortable: true, render: (value) => (
      <span className={`font-medium ${
        value > 0 ? 'text-green-600' : 'text-red-600'
      }`}>
        {value > 0 ? '+' : ''}{value} DH
      </span>
    )},
    { key: 'methode', label: 'Méthode', sortable: true, render: (value) => (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        value === 'Carte bancaire' ? 'bg-blue-100 text-blue-800' :
        value === 'Virement bancaire' ? 'bg-green-100 text-green-800' :
        'bg-gray-100 text-gray-800'
      }`}>
        {value}
      </span>
    )},
    { key: 'date', label: 'Date', sortable: true, render: (value) => 
      new Date(value).toLocaleDateString('fr-FR')
    },
    { key: 'statut', label: 'Statut', render: (value) => (
      <StatusBadge status={value} type="paiement" />
    )}
  ];

  const handleView = (item) => {
    // Mock invoice view
    alert(`Affichage de la facture ${item.reference}`);
  };

  const handleDownload = (item) => {
    // Mock invoice download
    alert(`Téléchargement de la facture ${item.reference}`);
  };

  const customActions = (item) => (
    <div className="flex items-center space-x-2">
      <button
        onClick={() => handleView(item)}
        className="p-1 text-blue-600 hover:text-blue-800 transition-colors"
        title="Voir la facture"
      >
        <Eye className="h-4 w-4" />
      </button>
      <button
        onClick={() => handleDownload(item)}
        className="p-1 text-green-600 hover:text-green-800 transition-colors"
        title="Télécharger la facture"
      >
        <Download className="h-4 w-4" />
      </button>
    </div>
  );

  // Calculate totals
  const totalPaid = items
    .filter(item => item.statut === 'Payé')
    .reduce((sum, item) => sum + item.montant, 0);

  const totalPending = items
    .filter(item => item.statut === 'En attente')
    .reduce((sum, item) => sum + item.montant, 0);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <CreditCard className="h-6 w-6 mr-2" />
            Paiements
          </h1>
          <p className="text-gray-600">Historique de vos transactions</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-md mr-3">
              <CreditCard className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Payé</p>
              <p className="text-lg font-bold text-green-600">+{totalPaid} DH</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-md mr-3">
              <CreditCard className="h-5 w-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">En attente</p>
              <p className="text-lg font-bold text-yellow-600">{totalPending} DH</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-md mr-3">
              <CreditCard className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Transactions</p>
              <p className="text-lg font-bold text-gray-900">{items.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-md mr-3">
              <CreditCard className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total</p>
              <p className="text-lg font-bold text-gray-900">{totalPaid + totalPending} DH</p>
            </div>
          </div>
        </div>
      </div>

      <DataTable
        data={items}
        columns={columns}
        searchable={true}
        filterable={true}
        customActions={customActions}
      />
    </div>
  );
};

export default PaiementsList;