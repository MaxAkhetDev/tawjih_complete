
import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { addArticle, updateArticle, deleteArticle, getArticles } from '../../../store/slices/articleSlice';
import { useSelector } from 'react-redux';
import type { Article } from '../../../services/articleApi';
import DataTable, { DataTableColumn } from '../../../components/ui/DataTable';
import CrudForm from '../../../components/ui/CrudForm';
import * as yup from 'yup';

import 'react-quill/dist/quill.snow.css';
import { Suspense, lazy } from 'react';
const ReactQuill = lazy(() => import('react-quill'));

const schema = yup.object({
  titre: yup.string().required('Titre requis'),
  contenu: yup.string().required('Contenu requis'),
  image_principale: yup.mixed().nullable(),
  documents: yup.mixed().nullable(),
  date_publication: yup.string().nullable(),
});

const fields = [
  { name: 'titre', label: 'Titre', type: 'text', required: true },
  { name: 'contenu', label: 'Contenu', type: 'quill', required: true },
  { name: 'image_principale', label: 'Image principale', type: 'file', required: false, accept: 'image/*' },
  { name: 'documents', label: 'Documents', type: 'file', required: false, multiple: true },
  { name: 'date_publication', label: 'Date de publication', type: 'date', required: false },
];

const columns: DataTableColumn<Article>[] = [
  { key: 'titre', label: 'Titre', sortable: true },
  { key: 'date_publication', label: 'Date de publication', sortable: true },
  { key: 'image_principale', label: 'Image', render: v => v ? <img src={typeof v === 'string' ? `/storage/articles/${v}` : ''} alt="img" style={{ maxWidth: 60, maxHeight: 40 }} /> : null },
  { key: 'contenu', label: 'Contenu', render: v => {
    // Supprimer les balises HTML et tronquer à 100 caractères
    const text = String(v).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ');
    const short = text.length > 100 ? text.slice(0, 50) + '…' : text;
    return <span title={text}>{short}</span>;
  } },
];

const AdminArticles = () => {
  const dispatch = useAppDispatch();
  const { dbArticles, loading, error } = useAppSelector((state) => state.article);
  const { user } = useSelector((state: any) => state.auth);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<Article | null>(null);
  const [quillValue, setQuillValue] = useState('');

  useEffect(() => {
    dispatch(getArticles());
  }, [dispatch]);

  const handleSubmit = async (data: any) => {
    try {
      // Ajout user_id
      if (!editingItem && user && user.id) {
        data.user_id = user.id;
      }
      // Gestion contenu Quill
      if (typeof data.contenu === 'undefined' || data.contenu === null) {
        data.contenu = quillValue;
      }
      // Correction: s'assurer que image_principale est bien un File
      if (data.image_principale && data.image_principale instanceof FileList) {
        if (data.image_principale.length > 0) {
          data.image_principale = data.image_principale[0];
        } else {
          delete data.image_principale;
        }
      } else if (editingItem && (!data.image_principale || typeof data.image_principale === 'string')) {
        // Si on édite et qu'aucun nouveau fichier n'est sélectionné, ne pas envoyer image_principale
        delete data.image_principale;
      }
      if (data.documents && data.documents instanceof FileList) {
        data.documents = Array.from(data.documents);
      }
      if (editingItem) {
        await dispatch(updateArticle({ id: String(editingItem.id), data })).unwrap();
      } else {
        await dispatch(addArticle(data)).unwrap();
      }
      setShowForm(false);
      setEditingItem(null);
      setQuillValue('');
    } catch (e) {}
  };

  const handleEdit = (item: Article) => {
    setEditingItem(item);
    setQuillValue(item.contenu || '');
    setShowForm(true);
  };

  const handleDelete = async (id: string | number) => {
    if (window.confirm('Supprimer cet article ?')) {
      try {
        await dispatch(deleteArticle(String(id))).unwrap();
      } catch (e) {}
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingItem(null);
    setQuillValue('');
  };

  // Toolbar Quill complète
  const quillModules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'color': [] }, { 'background': [] }],
      [{ 'list': 'ordered' }, { 'list': 'bullet' }],
      [{ 'align': [] }],
      ['blockquote', 'code-block'],
      ['link', 'image', 'video'],
      ['clean']
    ]
  };

  // Plein écran pour Quill
  const [isQuillFullScreen, setIsQuillFullScreen] = useState(false);

  // Custom render for CrudForm to support Quill
  const customRenderField = (field: any, props: any) => {
    if (field.type === 'quill') {
      return (
        <div>
          {/* Bouton plein écran toujours visible */}
          {!isQuillFullScreen && (
            <div style={{ marginBottom: 8, textAlign: 'right' }}>
              <button
                type="button"
                onClick={() => setIsQuillFullScreen(true)}
                className="bg-gray-200 hover:bg-gray-300 rounded px-2 py-1 text-xs"
              >
                Plein écran
              </button>
            </div>
          )}
          <Suspense fallback={<div>Chargement de l'éditeur...</div>}>
            <div
              style={isQuillFullScreen ? {
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                background: 'white',
                zIndex: 2000,
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                boxSizing: 'border-box',
              } : {}}
            >
              {isQuillFullScreen && (
                <button
                  type="button"
                  onClick={() => setIsQuillFullScreen(false)}
                  style={{ position: 'fixed', top: 24, right: 32, zIndex: 2100 }}
                  className="bg-gray-800 text-white hover:bg-gray-600 rounded px-3 py-2 text-sm shadow-lg"
                >
                  Quitter le plein écran
                </button>
              )}
              <ReactQuill
                value={props.value ?? quillValue}
                onChange={val => {
                  setQuillValue(val);
                  props.onChange && props.onChange(val);
                }}
                theme="snow"
                modules={quillModules}
                style={isQuillFullScreen
                  ? { flex: 1, minHeight: 300, resize: 'none' }
                  : { minHeight: 120, resize: 'vertical' }}
              />
            </div>
          </Suspense>
        </div>
      );
    }
    return undefined;
  };

  if (showForm) {
    return (
      <div>
        <h1 className="text-2xl font-bold mb-4">{editingItem ? 'Modifier' : 'Ajouter'} un article</h1>
        <CrudForm
          schema={schema}
          fields={fields as any}
          initialData={editingItem ?? { contenu: quillValue }}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isLoading={loading}
          renderField={customRenderField}
        />
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Liste des articles</h1>
        <button onClick={() => setShowForm(true)} className="px-4 py-2 bg-primary text-white rounded-md">Nouvel article</button>
      </div>
      {error && <div className="text-red-600 mb-2">{error}</div>}
      <DataTable
        data={dbArticles}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchable
        filterable
      />
    </div>
  );
};

export default AdminArticles;
