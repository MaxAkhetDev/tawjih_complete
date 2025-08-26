// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../store/store';
import { Plus, Award, FileText } from 'lucide-react';
import * as yup from 'yup';
import DataTable from '../../../components/ui/DataTable.tsx';
import CrudForm from '../../../components/ui/CrudForm.tsx';
import StatusBadge from '../../../components/ui/StatusBadge.tsx';
import { fetchCertificats, createCertificat, updateCertificat, deleteCertificat } from '../../../store/slices/certificatSlice';
import { getEtudiantByUser } from '../../../store/slices/etudiantSlice';

const schema = yup.object({
  nom: yup.string().required('Nom du certificat requis'),
  type: yup.string().required('Type requis'),
  score: yup.string(),
  date_obtention: yup.date().required('Date d\'obtention requise'),
  organisme: yup.string().required('Organisme requis'),
  fichier: yup.string()
});

const CertificatsList = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state: RootState) => state.certificat);
  const etudiantInfo = useSelector((state: RootState) => state.etudiant.etudiantInfo);
  const user = useSelector((state: RootState) => state.auth.user);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    dispatch(fetchCertificats());
  }, [dispatch]);

  // Charger l'étudiant connecté si pas déjà chargé
  useEffect(() => {
    if (!etudiantInfo && user && user.id) {
      dispatch(getEtudiantByUser(user.id));
    }
  }, [dispatch, etudiantInfo, user]);


  
  
  useEffect(()=>{
    console.log('user456', etudiantInfo)
  })
  const columns = [
    { key: 'nom', label: 'Nom du certificat', sortable: true },
    { key: 'type', label: 'Type', sortable: true, render: (value) => (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
        value === 'Langue' ? 'bg-blue-100 text-blue-800' :
        value === 'Technique' ? 'bg-purple-100 text-purple-800' :
        value === 'Professionnel' ? 'bg-green-100 text-green-800' :
        'bg-gray-100 text-gray-800'
      }`}>
        {value}
      </span>
    )},
    { key: 'score', label: 'Score' },
    { key: 'date_obtention', label: 'Date d\'obtention', sortable: true, render: (value) => 
      new Date(value).toLocaleDateString('fr-FR')
    },
    { key: 'organisme', label: 'Organisme' },
    { key: 'statut', label: 'Statut', render: (value) => (
      <StatusBadge status={value} type="document" />
    )}
  ];

  const fields = [
    { name: 'nom', label: 'Nom du certificat', type: 'text', required: true, fullWidth: true },
    { name: 'type', label: 'Type', type: 'select', required: true, options: [
      { value: 'Langue', label: 'Langue' },
      { value: 'Technique', label: 'Technique' },
      { value: 'Professionnel', label: 'Professionnel' },
      { value: 'Académique', label: 'Académique' }
    ]},
    { name: 'score', label: 'Score/Résultat', type: 'text' },
    { name: 'date_obtention', label: 'Date d\'obtention', type: 'date', required: true },
    { name: 'organisme', label: 'Organisme délivrant', type: 'text', required: true },
    { name: 'fichier', label: 'Fichier', type: 'file', fullWidth: true, onChange: (e: any) => setFile(e.target.files[0]) }
  ];

  const handleSubmit = async (data) => {
    try {
      // Block if etudiantInfo or etudiantInfo.id is missing
      if (!etudiantInfo || !etudiantInfo.id) {
        alert("Impossible d'ajouter un certificat : l'étudiant connecté n'est pas chargé. Veuillez réessayer plus tard.");
        return;
      }
      // Always format date_obtention as 'YYYY-MM-DD' string
      let formattedDate = data.date_obtention;
      if (formattedDate instanceof Date) {
        formattedDate = formattedDate.toISOString().slice(0, 10);
      } else if (typeof formattedDate === 'string') {
        // Try to parse and reformat if not already in YYYY-MM-DD
        const d = new Date(formattedDate);
        if (!isNaN(d.getTime())) {
          formattedDate = d.toISOString().slice(0, 10);
        }
      }
      // Remove 'fichier' from data if not present
      const toSend = { ...data, date_obtention: formattedDate, etudiant_id: etudiantInfo.id };
      if (!file) {
        delete toSend.fichier;
      }
      if (editingItem) {
        // Edition : on garde la logique simple (pas de fichier)
        await dispatch(updateCertificat({ id: editingItem.id, data: toSend })).unwrap();
      } else {
        // Création : on ajoute l'id de l'étudiant et le fichier si présent
        if (file) {
          const formData = new FormData();
          Object.entries(toSend).forEach(([key, value]) => {
            formData.append(key, value as any);
          });
          formData.append('fichier', file);
          await dispatch(createCertificat(formData as any)).unwrap();
        } else {
          await dispatch(createCertificat(toSend)).unwrap();
        }
        setFile(null);
      }
      setShowForm(false);
      setEditingItem(null);
    } catch (error) {
      console.error('Error saving certificat:', error);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce certificat ?')) {
      try {
        await dispatch(deleteCertificat(id)).unwrap();
      } catch (error) {
        console.error('Error deleting certificat:', error);
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingItem(null);
  };

  if (showForm) {
    return (
      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <Award className="h-6 w-6 mr-2" />
            {editingItem ? 'Modifier' : 'Ajouter'} un certificat
          </h1>
        </div>
        
        <CrudForm
          schema={schema}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          initialData={editingItem || {}}
          fields={fields}
          isLoading={loading}
        />
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <Award className="h-6 w-6 mr-2" />
            Certificats
          </h1>
          <p className="text-gray-600">Gérez vos certificats et diplômes</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Ajouter un certificat
        </button>
      </div>

      {/* Statistics */}
      {items.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {['Vérifié', 'En attente', 'Rejeté'].map((status) => {
            const count = items.filter(item => item.statut === status).length;
            return (
              <div key={status} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <div className="flex items-center">
                  <FileText className="h-5 w-5 text-gray-400 mr-2" />
                  <div>
                    <p className="text-sm font-medium text-gray-600">{status}</p>
                    <p className="text-lg font-bold text-gray-900">{count}</p>
                  </div>
                </div>
              </div>
            );
          })}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex items-center">
              <Award className="h-5 w-5 text-primary mr-2" />
              <div>
                <p className="text-sm font-medium text-gray-600">Total</p>
                <p className="text-lg font-bold text-gray-900">{items.length}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <DataTable
        data={items}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchable={true}
        filterable={true}
      />
    </div>
  );
};

export default CertificatsList;