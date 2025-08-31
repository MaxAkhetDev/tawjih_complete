import React, { useState, useMemo } from 'react';
import { Eye, Edit2, Trash2, Download, Search, Users } from 'lucide-react';
import type { User } from '../../services/userApi';

export type UserDataTableColumn = {
  key: keyof User;
  label: string;
  sortable?: boolean;
  render?: (value: any, row: User) => React.ReactNode;
};

interface UserDataTableProps {
  data: User[];
  columns: UserDataTableColumn[];
  onEdit?: (user: User) => void;
  onDelete?: (id: string) => void;
  onShowDetails?: (user: User) => void;
  hideSearch?: boolean;
}



const UserDataTable: React.FC<UserDataTableProps> = ({ 
  data, 
  columns, 
  onEdit, 
  onDelete, 
  onShowDetails, 
  hideSearch = false 
}) => {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [sortConfig, setSortConfig] = useState<{ key: keyof User; direction: 'asc' | 'desc' } | null>(null);
  const PAGE_SIZE = 10;

  // Tri des données
  const sortedData = useMemo(() => {
    if (!sortConfig) return data;
    
    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      
      // Gestion des valeurs undefined/null
      if (aValue == null && bValue == null) return 0;
      if (aValue == null) return sortConfig.direction === 'asc' ? 1 : -1;
      if (bValue == null) return sortConfig.direction === 'asc' ? -1 : 1;
      
      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [data, sortConfig]);

  // Filtrage sur prénom, nom, email, tel (seulement si search interne activé)
  const filteredData = useMemo(() => {
    if (hideSearch || !search) return sortedData;
    const s = search.toLowerCase();
    return sortedData.filter(u =>
      (u.first_name && u.first_name.toLowerCase().includes(s)) ||
      (u.last_name && u.last_name.toLowerCase().includes(s)) ||
      (u.email && u.email.toLowerCase().includes(s)) ||
      (u.tel && u.tel.toLowerCase().includes(s))
    );
  }, [sortedData, search, hideSearch]);

  // Pagination
  const totalPages = Math.ceil(filteredData.length / PAGE_SIZE) || 1;
  const paginatedData = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredData.slice(start, start + PAGE_SIZE);
  }, [filteredData, page]);

  // Si la recherche change, on revient à la page 1
  React.useEffect(() => { setPage(1); }, [search]);

  // Fonction de tri
  const handleSort = (key: keyof User) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // Export CSV (exporte tout le filtré, pas juste la page)
  const handleExportCSV = () => {
    const header = columns.map(col => col.label).join(',');
    const rows = filteredData.map(user =>
      columns.map(col => {
        let val = user[col.key];
        if (typeof val === 'string') {
          val = val.replace(/"/g, '""');
          return `"${val}"`;
        }
        return val ?? '';
      }).join(',')
    );
    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'utilisateurs.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Header avec statistiques et actions */}
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Informations et recherche */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 flex-1">
            <div className="flex items-center text-gray-600">
              <Users className="h-5 w-5 mr-2 text-orange-500" />
              <span className="font-medium">
                {filteredData.length} utilisateur{filteredData.length > 1 ? 's' : ''}
                {search && ' trouvé(s)'}
              </span>
            </div>
            
            {/* Barre de recherche intégrée */}
            {!hideSearch && (
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Rechercher un utilisateur..."
                  className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 text-sm"
                />
                {search && (
                  <button
                    onClick={() => setSearch('')}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Bouton d'export */}
          <button
            onClick={handleExportCSV}
            className="flex items-center px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 font-medium text-sm"
          >
            <Download className="h-4 w-4 mr-2" />
            Exporter CSV
          </button>
        </div>
      </div>
      {/* Tableau */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gradient-to-r from-orange-500 to-red-500">
            <tr>
              {columns.map(col => (
                <th
                  key={col.key as string}
                  className={`px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-white ${
                    col.sortable ? 'cursor-pointer hover:bg-white/10 transition-colors duration-200 select-none' : ''
                  }`}
                  onClick={col.sortable ? () => handleSort(col.key) : undefined}
                >
                  <div className="flex items-center space-x-1">
                    <span>{col.label}</span>
                    {col.sortable && (
                      <div className="flex flex-col">
                        <svg 
                          className={`h-3 w-3 ${
                            sortConfig?.key === col.key && sortConfig.direction === 'asc' 
                              ? 'text-white' : 'text-white/50'
                          }`} 
                          fill="currentColor" 
                          viewBox="0 0 20 20"
                        >
                          <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" />
                        </svg>
                        <svg 
                          className={`h-3 w-3 -mt-1 ${
                            sortConfig?.key === col.key && sortConfig.direction === 'desc' 
                              ? 'text-white' : 'text-white/50'
                          }`} 
                          fill="currentColor" 
                          viewBox="0 0 20 20"
                        >
                          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                </th>
              ))}
              {(onEdit || onDelete || onShowDetails) && (
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-white text-center">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedData.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} className="text-center py-12">
                  <div className="flex flex-col items-center justify-center text-gray-400">
                    <Users className="h-12 w-12 mb-4" />
                    <p className="text-lg font-medium">Aucun utilisateur trouvé</p>
                    <p className="text-sm">
                      {search ? 'Essayez de modifier votre recherche' : 'Commencez par ajouter des utilisateurs'}
                    </p>
                  </div>
                </td>
              </tr>
            )}
            {paginatedData.map((user) => (
              <tr
                key={user.id}
                className="hover:bg-orange-50 transition-all duration-200 group"
              >
                {columns.map(col => {
                  const value = user[col.key];
                  return (
                    <td
                      key={col.key as string}
                      className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 group-hover:text-orange-900 transition-colors duration-200"
                    >
                      {col.render ? col.render(value, user) : value}
                    </td>
                  );
                })}
                {(onEdit || onDelete || onShowDetails) && (
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <div className="flex items-center justify-center space-x-2">
                      {onShowDetails && (
                        <button
                          onClick={() => onShowDetails(user)}
                          className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-all duration-200 group/btn"
                          title="Voir détails"
                        >
                          <Eye className="h-4 w-4 group-hover/btn:scale-110 transition-transform duration-200" />
                        </button>
                      )}
                      {onEdit && (
                        <button
                          onClick={() => onEdit(user)}
                          className="p-2 text-orange-600 hover:text-orange-800 hover:bg-orange-50 rounded-lg transition-all duration-200 group/btn"
                          title="Modifier"
                        >
                          <Edit2 className="h-4 w-4 group-hover/btn:scale-110 transition-transform duration-200" />
                        </button>
                      )}
                      {onDelete && (
                        <button
                          onClick={() => onDelete(user.id)}
                          className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-all duration-200 group/btn"
                          title="Supprimer"
                        >
                          <Trash2 className="h-4 w-4 group-hover/btn:scale-110 transition-transform duration-200" />
                        </button>
                      )}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination améliorée */}
      {totalPages > 1 && (
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="text-sm text-gray-600">
              Affichage de {((page - 1) * PAGE_SIZE) + 1} à {Math.min(page * PAGE_SIZE, filteredData.length)} sur {filteredData.length} résultats
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setPage(1)}
                disabled={page === 1}
                className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-l-lg hover:bg-gray-50 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                Premier
              </button>
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border-t border-b border-gray-300 hover:bg-gray-50 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                Précédent
              </button>
              
              {/* Pages numériques */}
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else {
                  if (page <= 3) {
                    pageNum = i + 1;
                  } else if (page >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = page - 2 + i;
                  }
                }
                
                return (
                  <button
                    key={pageNum}
                    onClick={() => setPage(pageNum)}
                    className={`px-3 py-2 text-sm font-medium border-t border-b border-gray-300 transition-all duration-200 ${
                      page === pageNum
                        ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white border-orange-500'
                        : 'bg-white text-gray-500 hover:bg-gray-50 hover:text-gray-700'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border-t border-b border-gray-300 hover:bg-gray-50 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                Suivant
              </button>
              <button
                onClick={() => setPage(totalPages)}
                disabled={page === totalPages}
                className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-r-lg hover:bg-gray-50 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                Dernier
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDataTable;
