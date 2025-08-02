
import React, { useEffect } from 'react';
// import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Users, Eye, MessageSquare } from 'lucide-react';
// import { Link } from 'react-router-dom';
import DataTable, { DataTableColumn } from '../../../components/ui/DataTable';
import ProgressBar from '../../../components/ui/ProgressBar.tsx';
import { getEtudiants } from '../../../store/slices/etudiantSlice';
import { RootState, AppDispatch } from '../../../store/store';
import { Etudiant } from '../../../models/Etudiant';

const EtudiantsList: React.FC = () => {
  // const { t } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const { dbEtudiants } = useSelector((state: RootState) => state.etudiant);

  useEffect(() => {
    dispatch(getEtudiants());
  }, [dispatch]);

  type Student = Etudiant & { profileCompletion: number; telephone?: string; ville?: string };
  const columns: DataTableColumn<Student>[] = [
    { key: 'nom', label: 'Nom', sortable: true },
    { key: 'prenom', label: 'Prénom', sortable: true },
    { key: 'email', label: 'Email' },
    { key: 'telephone', label: 'Téléphone' },
    { key: 'ville', label: 'Ville', sortable: true },
    {
      key: 'profileCompletion',
      label: 'Profil',
      sortable: true,
      render: (value, _row) => {
        const percent = typeof value === 'number' ? value : 0;
        return (
          <div className="w-20">
            <ProgressBar
              percentage={percent}
              showLabel={false}
              size="sm"
              color={percent >= 80 ? 'success' : percent >= 60 ? 'warning' : 'error'}
            />
            <span className="text-xs text-gray-500">{percent}%</span>
          </div>
        );
      },
    },
    {
      key: 'actions' as keyof Student,
      label: 'Actions',
      render: (_: any, student: Student) => (
        <div className="flex items-center space-x-2">
          <button
            onClick={() => handleView(student)}
            className="p-1 text-blue-600 hover:text-blue-800 transition-colors"
            title="Voir le profil"
          >
            <Eye className="h-4 w-4" />
          </button>
          <button
            onClick={() => handleMessage(student)}
            className="p-1 text-green-600 hover:text-green-800 transition-colors"
            title="Envoyer un message"
          >
            <MessageSquare className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ];

  const handleView = (student: Student) => {
    // Navigate to student detail view (mock)
    alert(`Affichage du profil de ${student.prenom} ${student.nom}`);
  };

  const handleMessage = (student: Student) => {
    // Navigate to messaging with student (mock)
    alert(`Envoyer un message à ${student.prenom} ${student.nom}`);
  };

  // customActions removed; now handled in columns

  // Statistics
  const students: Student[] = dbEtudiants as Student[];
  const totalStudents = students.length;
  const highCompletion = students.filter(s => s.profileCompletion >= 80).length;
  const mediumCompletion = students.filter(s => s.profileCompletion >= 60 && s.profileCompletion < 80).length;
  const lowCompletion = students.filter(s => s.profileCompletion < 60).length;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <Users className="h-6 w-6 mr-2" />
            Mes étudiants
          </h1>
          <p className="text-gray-600">Gérez les étudiants qui vous sont assignés</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <Users className="h-5 w-5 text-blue-600 mr-2" />
            <div>
              <p className="text-sm font-medium text-gray-600">Total étudiants</p>
              <p className="text-lg font-bold text-blue-600">{totalStudents}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <Users className="h-5 w-5 text-green-600 mr-2" />
            <div>
              <p className="text-sm font-medium text-gray-600">Profil complet (≥80%)</p>
              <p className="text-lg font-bold text-green-600">{highCompletion}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <Users className="h-5 w-5 text-yellow-600 mr-2" />
            <div>
              <p className="text-sm font-medium text-gray-600">Profil moyen (60-80%)</p>
              <p className="text-lg font-bold text-yellow-600">{mediumCompletion}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-center">
            <Users className="h-5 w-5 text-red-600 mr-2" />
            <div>
              <p className="text-sm font-medium text-gray-600">
                   Profil incomplet (&lt;60%)
              </p>
              <p className="text-lg font-bold text-red-600">{lowCompletion}</p>
            </div>
          </div>
        </div>
      </div>

      <DataTable<Student>
        data={students}
        columns={columns}
        searchable={true}
        filterable={true}
      />
    </div>
  )
};

export default EtudiantsList;