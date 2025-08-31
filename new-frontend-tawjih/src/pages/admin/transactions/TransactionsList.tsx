import { useState } from 'react';
import { CreditCard, DollarSign, TrendingUp, Calendar, Search, Filter, Eye, Download } from 'lucide-react';

// Mock data pour les transactions
const mockTransactions = [
  {
    id: 1,
    user: { name: 'Ahmed Ben Ali', email: 'ahmed@example.com' },
    amount: 1500,
    type: 'payment',
    status: 'completed',
    date: '2025-01-15',
    description: 'Paiement inscription',
    method: 'card'
  },
  {
    id: 2,
    user: { name: 'Fatima Zahra', email: 'fatima@example.com' },
    amount: 2000,
    type: 'payment',
    status: 'pending',
    date: '2025-01-14',
    description: 'Paiement formation',
    method: 'bank_transfer'
  },
  {
    id: 3,
    user: { name: 'Mohamed Alami', email: 'mohamed@example.com' },
    amount: 500,
    type: 'refund',
    status: 'completed',
    date: '2025-01-13',
    description: 'Remboursement',
    method: 'card'
  }
];

const AdminTransactions = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedTransaction, setSelectedTransaction] = useState<any>(null);

  // Filtrage des transactions
  const filteredTransactions = mockTransactions.filter(transaction => {
    const matchesSearch = !searchTerm || 
      transaction.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.description.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesStatus = statusFilter === 'all' || transaction.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Statistiques
  const stats = [
    { 
      label: 'Total Transactions', 
      count: mockTransactions.length, 
      color: 'text-blue-600',
      bgColor: 'bg-gradient-to-r from-blue-500 to-blue-600',
      icon: CreditCard
    },
    { 
      label: 'Revenus Totaux', 
      count: `${mockTransactions.filter(t => t.type === 'payment').reduce((sum, t) => sum + t.amount, 0)} DH`, 
      color: 'text-green-600',
      bgColor: 'bg-gradient-to-r from-green-500 to-green-600',
      icon: DollarSign
    },
    { 
      label: 'En Attente', 
      count: mockTransactions.filter(t => t.status === 'pending').length, 
      color: 'text-orange-600',
      bgColor: 'bg-gradient-to-r from-orange-500 to-orange-600',
      icon: Calendar
    },
    { 
      label: 'Remboursements', 
      count: mockTransactions.filter(t => t.type === 'refund').length, 
      color: 'text-red-600',
      bgColor: 'bg-gradient-to-r from-red-500 to-red-600',
      icon: TrendingUp
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-50 text-green-700 border-green-200';
      case 'pending': return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'failed': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'payment': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'refund': return 'bg-purple-50 text-purple-700 border-purple-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header moderne avec gradient */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-orange-500 via-orange-600 to-red-500 p-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl border border-white/20">
                <CreditCard className="h-8 w-8 text-white" />
              </div>
              <div className="text-white">
                <h1 className="text-3xl font-bold">Gestion des transactions</h1>
                <p className="text-orange-100 mt-1">Suivez et gérez toutes les transactions financières</p>
              </div>
            </div>
            <button className="flex items-center px-6 py-3 bg-white text-orange-600 rounded-lg hover:bg-orange-50 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-medium">
              <Download className="h-5 w-5 mr-2" />
              Exporter
            </button>
          </div>
        </div>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200 group">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`p-3 ${stat.bgColor} rounded-lg shadow-lg`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    <p className={`text-2xl font-bold ${stat.color} group-hover:scale-105 transition-transform duration-200`}>
                      {stat.count}
                    </p>
                  </div>
                </div>
                <TrendingUp className="h-5 w-5 text-gray-400 group-hover:text-orange-500 transition-colors duration-200" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Barre de recherche et filtres */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Rechercher par utilisateur, email ou description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
            />
          </div>
          
          <div className="lg:w-64 relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 appearance-none bg-white"
            >
              <option value="all">Tous les statuts</option>
              <option value="completed">Complétées</option>
              <option value="pending">En attente</option>
              <option value="failed">Échouées</option>
            </select>
          </div>
        </div>
        
        <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
          <span>
            {filteredTransactions.length} transaction{filteredTransactions.length > 1 ? 's' : ''} 
            {searchTerm || statusFilter !== 'all' ? ' trouvée(s)' : ' au total'}
          </span>
          {(searchTerm || statusFilter !== 'all') && (
            <button
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('all');
              }}
              className="text-orange-600 hover:text-orange-700 font-medium"
            >
              Réinitialiser les filtres
            </button>
          )}
        </div>
      </div>

      {/* Tableau des transactions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gradient-to-r from-orange-500 to-red-500">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-white">Utilisateur</th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-white">Montant</th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-white">Type</th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-white">Statut</th>
                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-white">Date</th>
                <th className="px-6 py-4 text-center text-xs font-bold uppercase tracking-wider text-white">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredTransactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-orange-50 transition-all duration-200 group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{transaction.user.name}</div>
                      <div className="text-sm text-gray-500">{transaction.user.email}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-bold text-gray-900">{transaction.amount} DH</div>
                    <div className="text-sm text-gray-500">{transaction.method}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getTypeColor(transaction.type)}`}>
                      {transaction.type === 'payment' ? 'Paiement' : 'Remboursement'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(transaction.status)}`}>
                      {transaction.status === 'completed' ? 'Complétée' : 
                       transaction.status === 'pending' ? 'En attente' : 'Échouée'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(transaction.date).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <button
                      onClick={() => setSelectedTransaction(transaction)}
                      className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-all duration-200"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal de détails */}
      {selectedTransaction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-8 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Détails de la transaction</h3>
              <button
                onClick={() => setSelectedTransaction(null)}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-500">ID Transaction</label>
                <p className="font-medium text-gray-900">#{selectedTransaction.id}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Utilisateur</label>
                <p className="font-medium text-gray-900">{selectedTransaction.user.name}</p>
                <p className="text-sm text-gray-500">{selectedTransaction.user.email}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Montant</label>
                <p className="font-medium text-gray-900">{selectedTransaction.amount} DH</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Description</label>
                <p className="font-medium text-gray-900">{selectedTransaction.description}</p>
              </div>
            </div>
            
            <button
              onClick={() => setSelectedTransaction(null)}
              className="w-full mt-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminTransactions;
