import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import { fetchBaccalaureats, createBaccalaureat } from '../store/slices/baccalaureatSlice';
import { useForm } from 'react-hook-form';

const BaccalaureatPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const idEtud = useSelector((state: RootState) => state.etudiant.etudiantInfo?.id || '');
  const bacs = useSelector((state: RootState) => state.baccalaureat.items || []);
  const loading = useSelector((state: RootState) => state.baccalaureat.loading);
  const [formLoading, setFormLoading] = useState(false);

  // On suppose qu'un étudiant n'a qu'un seul bac (adapter si plusieurs)
  const bac = bacs.find((b: any) => b.etudiant_id === idEtud) || null;

  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm({
    defaultValues: {
      etab_nom_1bac: '', etab_adresse: '', etab_nom_2bac: '', etab_type: '', option: '', bac_type: '', annee_1bac: '', annee_2bac: '', filiere_1bac: '', filiere_2bac: '',
      moy_regional: '', note_ar_regional: '', note_fr_regional: '', moy_general_cc_1bac: '', moy_cc_s1_2bac: '', note_cc_math: '', note_cc_pc: '', note_cc_fr: '', note_cc_ang: '', note_cc_sp: '',
      etudiant_id: idEtud
    }
  });

  useEffect(() => {
    if (idEtud) {
      dispatch(fetchBaccalaureats());
    }
  }, [idEtud, dispatch]);

  useEffect(() => {
    if (bac) {
      reset({
        etab_nom_1bac: bac.etab_nom_1bac || '',
        etab_adresse: bac.etab_adresse || '',
        etab_nom_2bac: bac.etab_nom_2bac || '',
        etab_type: bac.etab_type || '',
        option: bac.option || '',
        bac_type: bac.bac_type || '',
        annee_1bac: bac.annee_1bac !== undefined && bac.annee_1bac !== null ? String(bac.annee_1bac) : '',
        annee_2bac: bac.annee_2bac !== undefined && bac.annee_2bac !== null ? String(bac.annee_2bac) : '',
        filiere_1bac: bac.filiere_1bac || '',
        filiere_2bac: bac.filiere_2bac || '',
        moy_regional: bac.moy_regional !== undefined && bac.moy_regional !== null ? String(bac.moy_regional) : '',
        note_ar_regional: bac.note_ar_regional !== undefined && bac.note_ar_regional !== null ? String(bac.note_ar_regional) : '',
        note_fr_regional: bac.note_fr_regional !== undefined && bac.note_fr_regional !== null ? String(bac.note_fr_regional) : '',
        moy_general_cc_1bac: bac.moy_general_cc_1bac !== undefined && bac.moy_general_cc_1bac !== null ? String(bac.moy_general_cc_1bac) : '',
        moy_cc_s1_2bac: bac.moy_cc_s1_2bac !== undefined && bac.moy_cc_s1_2bac !== null ? String(bac.moy_cc_s1_2bac) : '',
        note_cc_math: bac.note_cc_math !== undefined && bac.note_cc_math !== null ? String(bac.note_cc_math) : '',
        note_cc_pc: bac.note_cc_pc !== undefined && bac.note_cc_pc !== null ? String(bac.note_cc_pc) : '',
        note_cc_fr: bac.note_cc_fr !== undefined && bac.note_cc_fr !== null ? String(bac.note_cc_fr) : '',
        note_cc_ang: bac.note_cc_ang !== undefined && bac.note_cc_ang !== null ? String(bac.note_cc_ang) : '',
        note_cc_sp: bac.note_cc_sp !== undefined && bac.note_cc_sp !== null ? String(bac.note_cc_sp) : '',
        etudiant_id: idEtud
      });
    } else {
      reset({
        etab_nom_1bac: '', etab_adresse: '', etab_nom_2bac: '', etab_type: '', option: '', bac_type: '', annee_1bac: '', annee_2bac: '', filiere_1bac: '', filiere_2bac: '',
        moy_regional: '', note_ar_regional: '', note_fr_regional: '', moy_general_cc_1bac: '', moy_cc_s1_2bac: '', note_cc_math: '', note_cc_pc: '', note_cc_fr: '', note_cc_ang: '', note_cc_sp: '',
        etudiant_id: idEtud
      });
    }
  }, [bac, idEtud, reset]);

  const onSubmit = async (data: any) => {
    setFormLoading(true);
    try {
      await dispatch(createBaccalaureat(data));
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Informations Baccalauréat</h1>
      <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="etab_nom_1bac">Établissement 1ère année</label>
            <input type="text" id="etab_nom_1bac" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('etab_nom_1bac', { required: true })} />
            {errors.etab_nom_1bac && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="etab_adresse">Adresse établissement</label>
            <input type="text" id="etab_adresse" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('etab_adresse', { required: true })} />
            {errors.etab_adresse && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="etab_nom_2bac">Établissement 2ème année</label>
            <input type="text" id="etab_nom_2bac" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('etab_nom_2bac', { required: true })} />
            {errors.etab_nom_2bac && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="etab_type">Type établissement</label>
            <input type="text" id="etab_type" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('etab_type', { required: true })} />
            {errors.etab_type && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="option">Option</label>
            <input type="text" id="option" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('option', { required: true })} />
            {errors.option && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="bac_type">Type Bac</label>
            <input type="text" id="bac_type" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('bac_type', { required: true })} />
            {errors.bac_type && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="annee_1bac">Année 1ère Bac</label>
            <input type="number" id="annee_1bac" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('annee_1bac', { required: true })} />
            {errors.annee_1bac && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="annee_2bac">Année 2ème Bac</label>
            <input type="number" id="annee_2bac" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('annee_2bac', { required: true })} />
            {errors.annee_2bac && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="filiere_1bac">Filière 1ère Bac</label>
            <input type="text" id="filiere_1bac" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('filiere_1bac', { required: true })} />
            {errors.filiere_1bac && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="filiere_2bac">Filière 2ème Bac</label>
            <input type="text" id="filiere_2bac" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('filiere_2bac', { required: true })} />
            {errors.filiere_2bac && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          {/* Notes et autres champs */}
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="moy_regional">Moyenne Régional</label>
            <input type="number" step="0.01" id="moy_regional" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('moy_regional', { required: true })} />
            {errors.moy_regional && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="note_ar_regional">Note Arabe Régional</label>
            <input type="number" step="0.01" id="note_ar_regional" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('note_ar_regional', { required: true })} />
            {errors.note_ar_regional && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="note_fr_regional">Note Français Régional</label>
            <input type="number" step="0.01" id="note_fr_regional" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('note_fr_regional', { required: true })} />
            {errors.note_fr_regional && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="moy_general_cc_1bac">Moyenne Générale Contrôle Continu 1ère Bac</label>
            <input type="number" step="0.01" id="moy_general_cc_1bac" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('moy_general_cc_1bac', { required: true })} />
            {errors.moy_general_cc_1bac && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="moy_cc_s1_2bac">Moyenne CC S1 2ème Bac</label>
            <input type="number" step="0.01" id="moy_cc_s1_2bac" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('moy_cc_s1_2bac', { required: true })} />
            {errors.moy_cc_s1_2bac && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="note_cc_math">Note CC Math</label>
            <input type="number" step="0.01" id="note_cc_math" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('note_cc_math', { required: true })} />
            {errors.note_cc_math && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="note_cc_pc">Note CC PC</label>
            <input type="number" step="0.01" id="note_cc_pc" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('note_cc_pc', { required: true })} />
            {errors.note_cc_pc && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="note_cc_fr">Note CC Français</label>
            <input type="number" step="0.01" id="note_cc_fr" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('note_cc_fr', { required: true })} />
            {errors.note_cc_fr && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="note_cc_ang">Note CC Anglais</label>
            <input type="number" step="0.01" id="note_cc_ang" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('note_cc_ang', { required: true })} />
            {errors.note_cc_ang && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="note_cc_sp">Note CC SP</label>
            <input type="number" step="0.01" id="note_cc_sp" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('note_cc_sp', { required: true })} />
            {errors.note_cc_sp && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
        </div>
        <div className="flex justify-center mt-8">
          <button type="submit" disabled={formLoading || loading} className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors w-full">
            {(formLoading || loading) ? 'Enregistrement...' : 'Valider'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BaccalaureatPage;
