import React, { useState, useMemo } from 'react';
import { CircleEllipsis, Edit2, Trash2 } from 'lucide-react';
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
}



const UserDataTable: React.FC<UserDataTableProps> = ({ data, columns, onEdit, onDelete, onShowDetails }) => {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 12;

  // Filtrage sur prénom, nom, email, tel
  const filteredData = useMemo(() => {
    if (!search) return data;
    const s = search.toLowerCase();
    return data.filter(u =>
      (u.first_name && u.first_name.toLowerCase().includes(s)) ||
      (u.last_name && u.last_name.toLowerCase().includes(s)) ||
      (u.email && u.email.toLowerCase().includes(s)) ||
      (u.tel && u.tel.toLowerCase().includes(s))
    );
  }, [data, search]);

  // Pagination
  const totalPages = Math.ceil(filteredData.length / PAGE_SIZE) || 1;
  const paginatedData = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredData.slice(start, start + PAGE_SIZE);
  }, [filteredData, page]);

  // Si la recherche change, on revient à la page 1
  React.useEffect(() => { setPage(1); }, [search]);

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
    <div className="overflow-x-auto rounded-xl shadow-lg bg-white">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 px-4 pt-4 pb-2">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Rechercher..."
          className="w-full md:w-64 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <button
          onClick={handleExportCSV}
          className="mt-2 md:mt-0 px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors text-sm font-semibold shadow"
        >
          Télécharger CSV
        </button>
      </div>
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gradient-to-r from-primary to-blue-500 text-white sticky top-0 z-10">
          <tr>
            {columns.map(col => (
              <th
                key={col.key as string}
                className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider"
              >
                {col.label}
              </th>
            ))}
            {(onEdit || onDelete || onShowDetails) && (
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-center">Actions</th>
            )}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-100">
          {paginatedData.length === 0 && (
            <tr>
              <td colSpan={columns.length + 1} className="text-center py-8 text-gray-400 text-lg">
                Aucun utilisateur trouvé.
              </td>
            </tr>
          )}
          {paginatedData.map((user, idx) => (
            <tr
              key={user.id}
              className={
                `transition-colors duration-150 ${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-blue-50`
              }
            >
              {columns.map(col => {
                // Champs à compacter (email, tel)
                const compactKeys = ['email', 'tel'];
                const value = user[col.key];
                if (compactKeys.includes(col.key as string) && typeof value === 'string') {
                  const shortVal = value.length > 4 ? value.slice(0, 4) + '…' : value;
                  return (
                    <td
                      key={col.key as string}
                      className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 max-w-[60px] md:max-w-xs overflow-hidden text-ellipsis"
                    >
                      <span title={value}>{shortVal}</span>
                    </td>
                  );
                }
                return (
                  <td
                    key={col.key as string}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-700"
                  >
                    {col.render ? col.render(value, user) : value}
                  </td>
                );
              })}
              {(onEdit || onDelete || onShowDetails) && (
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  {onEdit && (
                    <button
                      onClick={() => onEdit(user)}
                      className="inline-flex items-center justify-center p-2 bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200 transition"
                      title="Modifier"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                  )}
                  {onDelete && (
                    <button
                      onClick={() => onDelete(user.id)}
                      className="inline-flex items-center justify-center p-2 bg-red-100 text-red-700 rounded-full hover:bg-red-200 transition ml-2"
                      title="Supprimer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                  {onShowDetails && (
                    <button
                      onClick={() => onShowDetails(user)}
                      className="inline-flex items-center justify-center p-2 bg-primary-100 text-primary-700 rounded-full hover:bg-primary-200 transition ml-2"
                      title="Voir détails"
                    >
                    <CircleEllipsis className="h-4 w-4"/>
                  </button>
)}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 py-4">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-3 py-1 rounded bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-50"
          >
            Précédent
          </button>
          <span className="text-sm text-gray-600">Page {page} / {totalPages}</span>
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-3 py-1 rounded bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-50"
          >
            Suivant
          </button>
        </div>
      )}
    </div>
  );
};

export default UserDataTable;
