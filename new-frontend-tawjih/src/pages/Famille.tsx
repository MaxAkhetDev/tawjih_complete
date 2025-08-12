
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import { fetchParentsByEtudiant, createParent, updateParent } from '../store/slices/parentmpSlice';
import { useForm } from 'react-hook-form';

const FamillePage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user);
  const idEtud = useSelector((state: RootState) => state.etudiant.etudiantInfo?.id || '');
  const parents = useSelector((state: RootState) => state.parentmp.items);
  const loading = useSelector((state: RootState) => state.parentmp.loading);
  const [formLoading, setFormLoading] = useState(false);

  // Formulaire react-hook-form
  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm({
    defaultValues: {
      pere_vivant: '1', nom_pere: '', nom_ar_pere: '', prenom_pere: '', prenom_ar_pere: '', cin_pere: '', profession_pere: '', profession_ar_pere: '', tel_pere: '', email_pere: '', lieu_travail_pere: '', lieu_ar_pere: '', date_naiss_pere: '',
      mere_vivant: '1', nom_mere: '', nom_ar_mere: '', prenom_mere: '', prenom_ar_mere: '', cin_mere: '', profession_mere: '', profession_ar_mere: '', tel_mere: '', email_mere: '', lieu_travail_mere: '', lieu_ar_mere: '', date_naiss_mere: '',
      etudiant_id: idEtud
    }
  });

  // Charger les parents à l'ouverture ou changement d'étudiant
  useEffect(() => {
    if (idEtud) {
      dispatch(fetchParentsByEtudiant(idEtud));
    }
  }, [idEtud, dispatch]);

  // Prérremplir le formulaire si parents trouvés
  useEffect(() => {
    const pere = parents?.pere;
    const mere = parents?.mere;
    reset({
      pere_vivant: pere ? pere.parent_vivant : '1',
      nom_pere: pere?.nom || '',
      nom_ar_pere: pere?.nom_ar || '',
      prenom_pere: pere?.prenom || '',
      prenom_ar_pere: pere?.prenom_ar || '',
      cin_pere: pere?.cin || '',
      profession_pere: pere?.profession_fr || '',
      profession_ar_pere: pere?.profession_ar || '',
      tel_pere: pere?.tel || '',
      email_pere: pere?.email || '',
      lieu_travail_pere: pere?.lieu_travail_fr || '',
      lieu_ar_pere: pere?.lieu_travail_ar || '',
      date_naiss_pere: pere?.date_naiss || '',
      mere_vivant: mere ? mere.parent_vivant : '1',
      nom_mere: mere?.nom || '',
      nom_ar_mere: mere?.nom_ar || '',
      prenom_mere: mere?.prenom || '',
      prenom_ar_mere: mere?.prenom_ar || '',
      cin_mere: mere?.cin || '',
      profession_mere: mere?.profession_fr || '',
      profession_ar_mere: mere?.profession_ar || '',
      tel_mere: mere?.tel || '',
      email_mere: mere?.email || '',
      lieu_travail_mere: mere?.lieu_travail_fr || '',
      lieu_ar_mere: mere?.lieu_travail_ar || '',
      date_naiss_mere: mere?.date_naiss || '',
      etudiant_id: idEtud
    });
  }, [parents, idEtud, reset]);

  // Soumission du formulaire
  const onSubmit = async (data: any) => {
    setFormLoading(true);
    try {
      const pere = parents?.pere;
      const mere = parents?.mere;
      const parentf = {
        pere_vivant: data.pere_vivant,
        nom_pere: data.nom_pere,
        nom_ar_pere: data.nom_ar_pere,
        prenom_pere: data.prenom_pere,
        prenom_ar_pere: data.prenom_ar_pere,
        cin_pere: data.cin_pere,
        profession_pere: data.profession_pere,
        profession_ar_pere: data.profession_ar_pere,
        tel_pere: data.tel_pere,
        email_pere: data.email_pere,
        lieu_travail_pere: data.lieu_travail_pere,
        lieu_ar_pere: data.lieu_ar_pere,
        date_naiss_pere: data.date_naiss_pere,
        mere_vivant: data.mere_vivant,
        nom_mere: data.nom_mere,
        nom_ar_mere: data.nom_ar_mere,
        prenom_mere: data.prenom_mere,
        prenom_ar_mere: data.prenom_ar_mere,
        cin_mere: data.cin_mere,
        profession_mere: data.profession_mere,
        profession_ar_mere: data.profession_ar_mere,
        tel_mere: data.tel_mere,
        email_mere: data.email_mere,
        lieu_travail_mere: data.lieu_travail_mere,
        lieu_ar_mere: data.lieu_ar_mere,
        date_naiss_mere: data.date_naiss_mere,
        etudiant_id: idEtud
      };
      if (pere && mere) {
        await dispatch(updateParent({ data: parentf }));
      } else {
        await dispatch(createParent(parentf));
      }
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Informations Famille</h1>
      <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        <h4 className="text-lg font-semibold mb-4">Information du père</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="nom_pere">Nom</label>
            <input type="text" id="nom_pere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('nom_pere', { required: true })} />
            {errors.nom_pere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div dir="rtl">
            <label className="block text-sm font-medium mb-1" htmlFor="nom_ar_pere">الإسم العائلي</label>
            <input type="text" id="nom_ar_pere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('nom_ar_pere', { required: true })} />
            {errors.nom_ar_pere && <span className="text-red-500 text-xs">هذا الحقل إلزامي</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="prenom_pere">Prénom</label>
            <input type="text" id="prenom_pere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('prenom_pere', { required: true })} />
            {errors.prenom_pere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div dir="rtl">
            <label className="block text-sm font-medium mb-1" htmlFor="prenom_ar_pere">الإسم الشخصي</label>
            <input type="text" id="prenom_ar_pere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('prenom_ar_pere', { required: true })} />
            {errors.prenom_ar_pere && <span className="text-red-500 text-xs">هذا الحقل إلزامي</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="profession_pere">Profession</label>
            <input type="text" id="profession_pere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('profession_pere', { required: true })} />
            {errors.profession_pere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div dir="rtl">
            <label className="block text-sm font-medium mb-1" htmlFor="profession_ar_pere">المهنة</label>
            <input type="text" id="profession_ar_pere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('profession_ar_pere', { required: true })} />
            {errors.profession_ar_pere && <span className="text-red-500 text-xs">هذا الحقل إلزامي</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="lieu_travail_pere">Lieu de travail</label>
            <input type="text" id="lieu_travail_pere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('lieu_travail_pere', { required: true })} />
            {errors.lieu_travail_pere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div dir="rtl">
            <label className="block text-sm font-medium mb-1" htmlFor="lieu_ar_pere">مكان العمل</label>
            <input type="text" id="lieu_ar_pere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('lieu_ar_pere', { required: true })} />
            {errors.lieu_ar_pere && <span className="text-red-500 text-xs">هذا الحقل إلزامي</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="date_naiss_pere">Date de naissance</label>
            <input type="date" id="date_naiss_pere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('date_naiss_pere', { required: true })} />
            {errors.date_naiss_pere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="cin_pere">CIN</label>
            <input type="text" id="cin_pere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('cin_pere', { required: true })} />
            {errors.cin_pere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="tel_pere">Téléphone</label>
            <input type="number" id="tel_pere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('tel_pere', { required: true })} />
            {errors.tel_pere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Vivant</label>
            <div className="flex gap-4 mt-2">
              <label className="flex items-center">
                <input type="radio" value="1" {...register('pere_vivant', { required: true })} checked={watch('pere_vivant') === '1'} onChange={() => setValue('pere_vivant', '1')} className="mr-2" /> Oui
              </label>
              <label className="flex items-center">
                <input type="radio" value="0" {...register('pere_vivant', { required: true })} checked={watch('pere_vivant') === '0'} onChange={() => setValue('pere_vivant', '0')} className="mr-2" /> Non
              </label>
            </div>
          </div>
        </div>
        <h4 className="text-lg font-semibold mt-6 mb-4">Information de la mère</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="nom_mere">Nom</label>
            <input type="text" id="nom_mere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('nom_mere', { required: true })} />
            {errors.nom_mere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div dir="rtl">
            <label className="block text-sm font-medium mb-1" htmlFor="nom_ar_mere">الإسم العائلي</label>
            <input type="text" id="nom_ar_mere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('nom_ar_mere', { required: true })} />
            {errors.nom_ar_mere && <span className="text-red-500 text-xs">هذا الحقل إلزامي</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="prenom_mere">Prénom</label>
            <input type="text" id="prenom_mere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('prenom_mere', { required: true })} />
            {errors.prenom_mere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div dir="rtl">
            <label className="block text-sm font-medium mb-1" htmlFor="prenom_ar_mere">الإسم الشخصي</label>
            <input type="text" id="prenom_ar_mere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('prenom_ar_mere', { required: true })} />
            {errors.prenom_ar_mere && <span className="text-red-500 text-xs">هذا الحقل إلزامي</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="profession_mere">Profession</label>
            <input type="text" id="profession_mere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('profession_mere', { required: true })} />
            {errors.profession_mere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div dir="rtl">
            <label className="block text-sm font-medium mb-1" htmlFor="profession_ar_mere">المهنة</label>
            <input type="text" id="profession_ar_mere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('profession_ar_mere', { required: true })} />
            {errors.profession_ar_mere && <span className="text-red-500 text-xs">هذا الحقل إلزامي</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="lieu_travail_mere">Lieu de travail</label>
            <input type="text" id="lieu_travail_mere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('lieu_travail_mere', { required: true })} />
            {errors.lieu_travail_mere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div dir="rtl">
            <label className="block text-sm font-medium mb-1" htmlFor="lieu_ar_mere">مكان العمل</label>
            <input type="text" id="lieu_ar_mere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('lieu_ar_mere', { required: true })} />
            {errors.lieu_ar_mere && <span className="text-red-500 text-xs">هذا الحقل إلزامي</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="date_naiss_mere">Date de naissance</label>
            <input type="date" id="date_naiss_mere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('date_naiss_mere', { required: true })} />
            {errors.date_naiss_mere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="cin_mere">CIN</label>
            <input type="text" id="cin_mere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('cin_mere', { required: true })} />
            {errors.cin_mere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="tel_mere">Téléphone</label>
            <input type="number" id="tel_mere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('tel_mere', { required: true })} />
            {errors.tel_mere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Vivant</label>
            <div className="flex gap-4 mt-2">
              <label className="flex items-center">
                <input type="radio" value="1" {...register('mere_vivant', { required: true })} checked={watch('mere_vivant') === '1'} onChange={() => setValue('mere_vivant', '1')} className="mr-2" /> Oui
              </label>
              <label className="flex items-center">
                <input type="radio" value="0" {...register('mere_vivant', { required: true })} checked={watch('mere_vivant') === '0'} onChange={() => setValue('mere_vivant', '0')} className="mr-2" /> Non
              </label>
            </div>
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

export default FamillePage;
