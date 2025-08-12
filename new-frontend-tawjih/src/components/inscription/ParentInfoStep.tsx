
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from '../../store/store';
import { fetchParentsByEtudiant, createParent, updateParent } from '../../store/slices/parentmpSlice';

type ParentsInfoProps = {
  next: () => void;
  prev: () => void;
  idEtud: string;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
};

type ParentsFormData = {
  pere_vivant: string; // '1' ou '0'
  nom_pere: string;
  nom_ar_pere: string;
  prenom_pere: string;
  prenom_ar_pere: string;
  cin_pere: string;
  profession_pere: string;
  profession_ar_pere: string;
  tel_pere: string;
  email_pere: string;
  lieu_travail_pere: string;
  lieu_ar_pere: string;
  date_naiss_pere: string;
  mere_vivant: string; // '1' ou '0'
  nom_mere: string;
  nom_ar_mere: string;
  prenom_mere: string;
  prenom_ar_mere: string;
  cin_mere: string;
  profession_mere: string;
  profession_ar_mere: string;
  tel_mere: string;
  email_mere: string;
  lieu_travail_mere: string;
  lieu_ar_mere: string;
  date_naiss_mere: string;
  etudiant_id: string;
};


const ParentsInfo: React.FC<ParentsInfoProps> = ({ next, prev, idEtud, loading, setLoading }) => {
  const dispatch = useDispatch<AppDispatch>();
  const parents = useSelector((state: RootState) => state.parentmp.items) || {};
  const parentmpLoading = useSelector((state: RootState) => state.parentmp.loading);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<ParentsFormData>({
    defaultValues: {
      pere_vivant: '1',
      nom_pere: "",
      nom_ar_pere: "",
      prenom_pere: "",
      prenom_ar_pere: "",
      cin_pere: "",
      profession_pere: "",
      profession_ar_pere: "",
      tel_pere: "",
      email_pere: "",
      lieu_travail_pere: "",
      lieu_ar_pere: "",
      date_naiss_pere: "",
      mere_vivant: '1',
      nom_mere: "",
      nom_ar_mere: "",
      prenom_mere: "",
      prenom_ar_mere: "",
      cin_mere: "",
      profession_mere: "",
      profession_ar_mere: "",
      tel_mere: "",
      email_mere: "",
      lieu_travail_mere: "",
      lieu_ar_mere: "",
      date_naiss_mere: "",
      etudiant_id: idEtud,
    },
  });


  // Récupérer les parents à chaque changement d'idEtud
  useEffect(() => {
    if (idEtud) {
      dispatch(fetchParentsByEtudiant(idEtud));
    }
  }, [idEtud, dispatch]);

  useEffect(() => {
    console.log("test3", parents);
  }, [idEtud, dispatch]);

  // Prérremplir le formulaire si parents trouvés (forcer le reset si id change)
  useEffect(() => {
    const pere = parents?.pere;
    const mere = parents?.mere;
    if (pere || mere) {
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
        etudiant_id: idEtud,
      });
    } else {
      reset({
        pere_vivant: '1',
        nom_pere: "",
        nom_ar_pere: "",
        prenom_pere: "",
        prenom_ar_pere: "",
        cin_pere: "",
        profession_pere: "",
        profession_ar_pere: "",
        tel_pere: "",
        email_pere: "",
        lieu_travail_pere: "",
        lieu_ar_pere: "",
        date_naiss_pere: "",
        mere_vivant: '1',
        nom_mere: "",
        nom_ar_mere: "",
        prenom_mere: "",
        prenom_ar_mere: "",
        cin_mere: "",
        profession_mere: "",
        profession_ar_mere: "",
        tel_mere: "",
        email_mere: "",
        lieu_travail_mere: "",
        lieu_ar_mere: "",
        date_naiss_mere: "",
        etudiant_id: idEtud,
      });
    }
  }, [
    idEtud,
    reset,
    JSON.stringify(parents)
  ]);

  // Création ou mise à jour des parents
  const submitForm = async (formData: ParentsFormData) => {
    setLoading(true);
    try {
      const pere = parents.pere;
      const mere = parents.mere;
      const parentf = {
        pere_vivant: formData.pere_vivant,
        nom_pere: formData.nom_pere,
        nom_ar_pere: formData.nom_ar_pere,
        prenom_pere: formData.prenom_pere,
        prenom_ar_pere: formData.prenom_ar_pere,
        cin_pere: formData.cin_pere,
        profession_pere: formData.profession_pere,
        profession_ar_pere: formData.profession_ar_pere,
        tel_pere: formData.tel_pere,
        email_pere: formData.email_pere,
        lieu_travail_pere: formData.lieu_travail_pere,
        lieu_ar_pere: formData.lieu_ar_pere,
        date_naiss_pere: formData.date_naiss_pere,
        mere_vivant: formData.mere_vivant,
        nom_mere: formData.nom_mere,
        nom_ar_mere: formData.nom_ar_mere,
        prenom_mere: formData.prenom_mere,
        prenom_ar_mere: formData.prenom_ar_mere,
        cin_mere: formData.cin_mere,
        profession_mere: formData.profession_mere,
        profession_ar_mere: formData.profession_ar_mere,
        tel_mere: formData.tel_mere,
        email_mere: formData.email_mere,
        lieu_travail_mere: formData.lieu_travail_mere,
        lieu_ar_mere: formData.lieu_ar_mere,
        date_naiss_mere: formData.date_naiss_mere,
        etudiant_id: idEtud,
      };
      if (pere && pere.id && mere && mere.id) {
        await dispatch(updateParent({ data: parentf }));
      } else {
        await dispatch(createParent(parentf));
      }
      next();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200">
      {(loading || parentmpLoading) ? (
        <div className="flex justify-center items-center h-32">
          <svg className="animate-spin h-8 w-8 text-gray-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
          </svg>
        </div>
      ) : (
        <form className="space-y-6" onSubmit={handleSubmit(submitForm)}>
          <h4 className="text-lg font-semibold mb-4">Information du père</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="nom_pere">Nom</label>
              <input type="text" id="nom_pere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('nom_pere', { required: true })} value={watch('nom_pere') || ''} onChange={e => setValue('nom_pere', e.target.value)} />
              {errors.nom_pere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
            </div>
            <div dir="rtl">
              <label className="block text-sm font-medium mb-1" htmlFor="nom_ar_pere">الإسم العائلي</label>
              <input type="text" id="nom_ar_pere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('nom_ar_pere', { required: true })} value={watch('nom_ar_pere') || ''} onChange={e => setValue('nom_ar_pere', e.target.value)} />
              {errors.nom_ar_pere && <span className="text-red-500 text-xs">هذا الحقل إلزامي</span>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="prenom_pere">Prénom</label>
              <input type="text" id="prenom_pere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('prenom_pere', { required: true })} value={watch('prenom_pere') || ''} onChange={e => setValue('prenom_pere', e.target.value)} />
              {errors.prenom_pere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
            </div>
            <div dir="rtl">
              <label className="block text-sm font-medium mb-1" htmlFor="prenom_ar_pere">الإسم الشخصي</label>
              <input type="text" id="prenom_ar_pere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('prenom_ar_pere', { required: true })} value={watch('prenom_ar_pere') || ''} onChange={e => setValue('prenom_ar_pere', e.target.value)} />
              {errors.prenom_ar_pere && <span className="text-red-500 text-xs">هذا الحقل إلزامي</span>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="profession_pere">Profession</label>
              <input type="text" id="profession_pere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('profession_pere', { required: true })} value={watch('profession_pere') || ''} onChange={e => setValue('profession_pere', e.target.value)} />
              {errors.profession_pere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
            </div>
            <div dir="rtl">
              <label className="block text-sm font-medium mb-1" htmlFor="profession_ar_pere">المهنة</label>
              <input type="text" id="profession_ar_pere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('profession_ar_pere', { required: true })} value={watch('profession_ar_pere') || ''} onChange={e => setValue('profession_ar_pere', e.target.value)} />
              {errors.profession_ar_pere && <span className="text-red-500 text-xs">هذا الحقل إلزامي</span>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="lieu_travail_pere">Lieu de travail</label>
              <input type="text" id="lieu_travail_pere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('lieu_travail_pere', { required: true })} value={watch('lieu_travail_pere') || ''} onChange={e => setValue('lieu_travail_pere', e.target.value)} />
              {errors.lieu_travail_pere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
            </div>
            <div dir="rtl">
              <label className="block text-sm font-medium mb-1" htmlFor="lieu_ar_pere">مكان العمل</label>
              <input type="text" id="lieu_ar_pere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('lieu_ar_pere', { required: true })} value={watch('lieu_ar_pere') || ''} onChange={e => setValue('lieu_ar_pere', e.target.value)} />
              {errors.lieu_ar_pere && <span className="text-red-500 text-xs">هذا الحقل إلزامي</span>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="date_naiss_pere">Date de naissance</label>
              <input type="date" id="date_naiss_pere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('date_naiss_pere', { required: true })} value={watch('date_naiss_pere') || ''} onChange={e => setValue('date_naiss_pere', e.target.value)} />
              {errors.date_naiss_pere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="cin_pere">CIN</label>
              <input type="text" id="cin_pere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('cin_pere', { required: true })} value={watch('cin_pere') || ''} onChange={e => setValue('cin_pere', e.target.value)} />
              {errors.cin_pere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="tel_pere">Téléphone</label>
              <input type="number" id="tel_pere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('tel_pere', { required: true })} value={watch('tel_pere') || ''} onChange={e => setValue('tel_pere', e.target.value)} />
              {errors.tel_pere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Vivant</label>
              <div className="flex gap-4 mt-2">
                <label className="flex items-center">
              <input type="radio" name="pere_vivant" checked={watch('pere_vivant') === '1'} onChange={() => setValue('pere_vivant', '1')} className="mr-2" /> Oui
                </label>
                <label className="flex items-center">
              <input type="radio" name="pere_vivant" checked={watch('pere_vivant') === '0'} onChange={() => setValue('pere_vivant', '0')} className="mr-2" /> Non
                </label>
              </div>
            </div>
          </div>
          <h4 className="text-lg font-semibold mt-6 mb-4">Information de la mère</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="nom_mere">Nom</label>
              <input type="text" id="nom_mere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('nom_mere', { required: true })} value={watch('nom_mere') || ''} onChange={e => setValue('nom_mere', e.target.value)} />
              {errors.nom_mere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
            </div>
            <div dir="rtl">
              <label className="block text-sm font-medium mb-1" htmlFor="nom_ar_mere">الإسم العائلي</label>
              <input type="text" id="nom_ar_mere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('nom_ar_mere', { required: true })} value={watch('nom_ar_mere') || ''} onChange={e => setValue('nom_ar_mere', e.target.value)} />
              {errors.nom_ar_mere && <span className="text-red-500 text-xs">هذا الحقل إلزامي</span>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="prenom_mere">Prénom</label>
              <input type="text" id="prenom_mere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('prenom_mere', { required: true })} value={watch('prenom_mere') || ''} onChange={e => setValue('prenom_mere', e.target.value)} />
              {errors.prenom_mere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
            </div>
            <div dir="rtl">
              <label className="block text-sm font-medium mb-1" htmlFor="prenom_ar_mere">الإسم الشخصي</label>
              <input type="text" id="prenom_ar_mere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('prenom_ar_mere', { required: true })} value={watch('prenom_ar_mere') || ''} onChange={e => setValue('prenom_ar_mere', e.target.value)} />
              {errors.prenom_ar_mere && <span className="text-red-500 text-xs">هذا الحقل إلزامي</span>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="profession_mere">Profession</label>
              <input type="text" id="profession_mere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('profession_mere', { required: true })} value={watch('profession_mere') || ''} onChange={e => setValue('profession_mere', e.target.value)} />
              {errors.profession_mere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
            </div>
            <div dir="rtl">
              <label className="block text-sm font-medium mb-1" htmlFor="profession_ar_mere">المهنة</label>
              <input type="text" id="profession_ar_mere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('profession_ar_mere', { required: true })} value={watch('profession_ar_mere') || ''} onChange={e => setValue('profession_ar_mere', e.target.value)} />
              {errors.profession_ar_mere && <span className="text-red-500 text-xs">هذا الحقل إلزامي</span>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="lieu_travail_mere">Lieu de travail</label>
              <input type="text" id="lieu_travail_mere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('lieu_travail_mere', { required: true })} value={watch('lieu_travail_mere') || ''} onChange={e => setValue('lieu_travail_mere', e.target.value)} />
              {errors.lieu_travail_mere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
            </div>
            <div dir="rtl">
              <label className="block text-sm font-medium mb-1" htmlFor="lieu_ar_mere">مكان العمل</label>
              <input type="text" id="lieu_ar_mere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('lieu_ar_mere', { required: true })} value={watch('lieu_ar_mere') || ''} onChange={e => setValue('lieu_ar_mere', e.target.value)} />
              {errors.lieu_ar_mere && <span className="text-red-500 text-xs">هذا الحقل إلزامي</span>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="date_naiss_mere">Date de naissance</label>
              <input type="date" id="date_naiss_mere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('date_naiss_mere', { required: true })} value={watch('date_naiss_mere') || ''} onChange={e => setValue('date_naiss_mere', e.target.value)} />
              {errors.date_naiss_mere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="cin_mere">CIN</label>
              <input type="text" id="cin_mere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('cin_mere', { required: true })} value={watch('cin_mere') || ''} onChange={e => setValue('cin_mere', e.target.value)} />
              {errors.cin_mere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="tel_mere">Téléphone</label>
              <input type="number" id="tel_mere" className="w-full px-3 py-2 border border-gray-300 rounded-md" {...register('tel_mere', { required: true })} value={watch('tel_mere') || ''} onChange={e => setValue('tel_mere', e.target.value)} />
              {errors.tel_mere && <span className="text-red-500 text-xs">Ce champ est obligatoire</span>}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Vivant</label>
              <div className="flex gap-4 mt-2">
                <label className="flex items-center">
              <input type="radio" name="mere_vivant" checked={watch('mere_vivant') === '1'} onChange={() => setValue('mere_vivant', '1')} className="mr-2" /> Oui
                </label>
                <label className="flex items-center">
              <input type="radio" name="mere_vivant" checked={watch('mere_vivant') === '0'} onChange={() => setValue('mere_vivant', '0')} className="mr-2" /> Non
                </label>
              </div>
            </div>
          </div>
          <div className="flex justify-between mt-8">
            <button type="button" onClick={prev} className="px-6 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors">Précédent</button>
            <button type="submit" disabled={loading} className="px-6 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors">{loading ? 'Enregistrement...' : 'Suivant'}</button>
          </div>
        </form>
      )}
    </div>
  );
};

export default ParentsInfo;
