import { useState, useEffect } from 'react';
// import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Settings, Users, UserCheck, Shuffle } from 'lucide-react';
import DataTable, { DataTableColumn } from '../../../components/ui/DataTable';
import { fetchAssignments, reassignStudent } from '../../../store/slices/assignmentSlice';
import { getEtudiants } from '../../../store/slices/etudiantSlice';
import { fetchUsers } from '../../../store/slices/userSlice';

const AffectationsList = () => {
  // const { t } = useTranslation();
  const dispatch = useDispatch<any>();
  const { items: assignments } = useSelector((state: any) => state.assignment);
  // const { items: etudiants } = useSelector((state: any) => state.etudiant);
  const { items: users } = useSelector((state: any) => state.user);
  const [showReassignModal, setShowReassignModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<any>(null);
  const [selectedEmployee, setSelectedEmployee] = useState('');

  useEffect(() => {
    dispatch(fetchAssignments());
    dispatch(getEtudiants());
    dispatch(fetchUsers());
  }, [dispatch]);

  // Get only employees
  const employees = users.filter((user: any) => user.role === 'employee');

  const columns: DataTableColumn<any>[] = [
    { key: 'etudiantNom', label: 'Étudiant', sortable: true },
    { key: 'employeNom', label: 'Employé assigné', sortable: true },
    { key: 'dateAssignation', label: "Date d'assignation", sortable: true, render: (value: any) => value ? new Date(value as string).toLocaleDateString('fr-FR') : '' },
    { key: 'statut', label: 'Statut', render: (value: any) => (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        value === 'Actif' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
      }`}>
        {value}
      </span>
    ) },
    {
      key: 'actions' as keyof any,
      label: 'Actions',
      render: (_: any, assignment: any) => (
        <button
          onClick={() => handleReassign(assignment)}
          className="p-1 text-blue-600 hover:text-blue-800 transition-colors"
          title="Réassigner"
        >
          <Shuffle className="h-4 w-4" />
        </button>
      ),
    },
  ];

  const handleReassign = (assignment: any) => {
    setSelectedAssignment(assignment);
    setShowReassignModal(true);
  };

  const handleConfirmReassign = () => {
    if (selectedAssignment && selectedEmployee) {
      const employee = employees.find((e: any) => e.id === selectedEmployee);
      dispatch(reassignStudent({
        id: selectedAssignment.id,
        data: {
          newEmployeId: selectedEmployee,
          newEmployeNom: `${employee.prenom} ${employee.nom}`
        }
      }) as any);
      setShowReassignModal(false);
      setSelectedAssignment(null);
      setSelectedEmployee('');
    }
  };

  // customActions removed; now handled in columns

  // Statistics
  const totalAssignments = assignments.length;
  const employeeStats = employees.map((employee: any) => ({
    ...employee,
    assignedCount: assignments.filter((a: any) => a.employeId === employee.id).length
  }));

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <Settings className="h-6 w-6 mr-2" />
            Affectations étudiant-employé
          </h1>
          <p className="text-gray-600">Gérez l'assignation des étudiants aux employés</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <Users className="h-5 w-5 text-blue-600 mr-2" />
            <div>
              <p className="text-sm font-medium text-gray-600">Total assignations</p>
              <p className="text-lg font-bold text-blue-600">{totalAssignments}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <UserCheck className="h-5 w-5 text-green-600 mr-2" />
            <div>
              <p className="text-sm font-medium text-gray-600">Employés actifs</p>
              <p className="text-lg font-bold text-green-600">{employees.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <Settings className="h-5 w-5 text-purple-600 mr-2" />
            <div>
              <p className="text-sm font-medium text-gray-600">Moyenne par employé</p>
              <p className="text-lg font-bold text-purple-600">
                {employees.length > 0 ? Math.round(totalAssignments / employees.length) : 0}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Employee Load Distribution */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Répartition des charges par employé
        </h3>
        <div className="space-y-3">
          {employeeStats.map((employee: any) => (
            <div key={employee.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <Users className="h-4 w-4 text-white" />
                </div>
                <span className="font-medium text-gray-900">
                  {employee.prenom} {employee.nom}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">
                  {employee.assignedCount} étudiants
                </span>
                <div className="w-24 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full" 
                    style={{ 
                      width: `${totalAssignments > 0 ? (employee.assignedCount / totalAssignments) * 100 : 0}%` 
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <DataTable<any>
        data={assignments}
        columns={columns}
        searchable={true}
        filterable={true}
      />

      {/* Reassign Modal */}
      {showReassignModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Réassigner l'étudiant
            </h3>
            
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">
                Étudiant: <span className="font-medium">{selectedAssignment?.etudiantNom}</span>
              </p>
              <p className="text-sm text-gray-600 mb-4">
                Employé actuel: <span className="font-medium">{selectedAssignment?.employeNom}</span>
              </p>
              
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nouvel employé:
              </label>
              <select
                value={selectedEmployee}
                onChange={(e) => setSelectedEmployee(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">Sélectionner un employé</option>
                {employees
                  .filter((e: any) => e.id !== selectedAssignment?.employeId)
                  .map((employee: any) => (
                    <option key={employee.id} value={employee.id}>
                      {employee.prenom} {employee.nom}
                    </option>
                  ))
                }
              </select>
            </div>

            <div className="flex justify-end space-x-2">
              <button
                onClick={() => {
                  setShowReassignModal(false);
                  setSelectedAssignment(null);
                  setSelectedEmployee('');
                }}
                className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={handleConfirmReassign}
                disabled={!selectedEmployee}
                className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AffectationsList;