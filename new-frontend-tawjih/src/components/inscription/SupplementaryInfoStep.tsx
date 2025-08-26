import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';

interface SupplementaryInfoStepProps {
  data: any;
  onDataChange?: (data: any) => void;
  onNext?: () => void;
  onPrevious?: () => void;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}

const SupplementaryInfoStep: React.FC<SupplementaryInfoStepProps> = ({
  data,
  onDataChange,
  onNext,
  onPrevious,
  loading,
  setLoading
}) => {
  // Replace Redux selectors with props or static data as needed
  const dbLoisirs = [
    { value: 'sport', label: 'Sport' },
    { value: 'musique', label: 'Musique' },
    { value: 'lecture', label: 'Lecture' },
    { value: 'theatre', label: 'Théâtre' }
  ];
  const dbLangues = [
    { value: 'francais', label: 'Français' },
    { value: 'anglais', label: 'Anglais' },
    { value: 'espagnol', label: 'Espagnol' },
    { value: 'arabe', label: 'Arabe' }
  ];
  const idEtud = '';


  // Préremplissage à partir des props data
  const initialLoisirs = Array.isArray(data?.loisirs) ? data.loisirs.map((l: any) => l.loisir_id || l) : [];
  const initialLangues = Array.isArray(data?.langues) ? data.langues.map((l: any) => l.langue_id || l) : [];
  const initialDiplomes = Array.isArray(data?.diplomes) ? data.diplomes : [];
  const initialPrix = Array.isArray(data?.prix) ? data.prix : [];
  const initialLoisirPerso = Array.isArray(data?.loisir_personalise) ? data.loisir_personalise : [];
  const initialLanguePerso = Array.isArray(data?.langue_personalise) ? data.langue_personalise : [];

  const { register, handleSubmit, formState: { errors, touchedFields, isSubmitted }, reset } = useForm({
    defaultValues: {
      loisirs: initialLoisirs,
      langues: initialLangues,
      diplomes: initialDiplomes,
      prix: initialPrix,
      loisir_personalise: initialLoisirPerso,
      langue_personalise: initialLanguePerso,
      etudiant_id: data?.etudiant_id || idEtud,
      motivation: data?.motivation || ''
    }
  });

  const [selectedLoisirs, setSelectedLoisirs] = useState<string[]>(initialLoisirs);
  const [selectedLangues, setSelectedLangues] = useState<string[]>(initialLangues);
  const [diplomes, setDiplomes] = useState<any[]>(initialDiplomes);
  const [prix, setPrix] = useState<any[]>(initialPrix);
  const [loisirs, setLoisir] = useState<any[]>(initialLoisirPerso);
  const [langues, setLangue] = useState<any[]>(initialLanguePerso);

  // Synchroniser le formulaire si data change (ex: navigation entre étapes)
  useEffect(() => {
    console.log('🔄 Supplémentaire - Mise à jour du formulaire avec les données props:', data);
    reset({
      loisirs: initialLoisirs,
      langues: initialLangues,
      diplomes: initialDiplomes,
      prix: initialPrix,
      loisir_personalise: initialLoisirPerso,
      langue_personalise: initialLanguePerso,
      etudiant_id: data?.etudiant_id || idEtud,
      motivation: data?.motivation || ''
    });
    setSelectedLoisirs(initialLoisirs);
    setSelectedLangues(initialLangues);
    setDiplomes(initialDiplomes);
    setPrix(initialPrix);
    setLoisir(initialLoisirPerso);
    setLangue(initialLanguePerso);
  }, [data]);

  useEffect(() => {
    // No need to fetch loisirs/langues, using static arrays above
  }, []);

  const handleAddDiplome = () => {
    setDiplomes([...diplomes, { nom: '', domaine: '' }]);
  };
  const handleAddPrix = () => {
    setPrix([...prix, { nom: '', domaine: '' }]);
  };
  const handleAddLoisir = () => {
    setLoisir([...loisirs, { nom: '' }]);
  };
  const handleAddLangue = () => {
    setLangue([...langues, { nom: '' }]);
  };
  const handleDiplomeChange = (index: number, field: string, value: string) => {
    const updatedDiplomes = [...diplomes];
    updatedDiplomes[index][field] = value;
    setDiplomes(updatedDiplomes);
  };
  const handlePrixChange = (index: number, field: string, value: string) => {
    const updatedPrix = [...prix];
    updatedPrix[index][field] = value;
    setPrix(updatedPrix);
  };
  const handleLoisirChange = (index: number, value: string) => {
    const updatedLoisir = [...loisirs];
    updatedLoisir[index]['nom'] = value;
    setLoisir(updatedLoisir);
  };
  const handleLangueChange = (index: number, value: string) => {
    const updatedLangue = [...langues];
    updatedLangue[index]['nom'] = value;
    setLangue(updatedLangue);
  };
  const handleRemoveDiplome = (index: number) => {
    setDiplomes(diplomes.filter((_, i) => i !== index));
  };
  const handleRemovePrix = (index: number) => {
    setPrix(prix.filter((_, i) => i !== index));
  };
  const handleRemoveLoisir = (index: number) => {
    setLoisir(loisirs.filter((_, i) => i !== index));
  };
  const handleRemoveLangue = (index: number) => {
    setLangue(langues.filter((_, i) => i !== index));
  };
  const handleLoisirsChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const options = Array.from(e.target.selectedOptions, option => option.value);
    setSelectedLoisirs(options);
  };
  const handleLanguesChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const options = Array.from(e.target.selectedOptions, option => option.value);
    setSelectedLangues(options);
  };


  const onSubmit = async (formData: any) => {
    setLoading(true);
    try {
      // Validation personnalisée
      const hasEmptyLoisir = loisirs.some(loisir => !loisir.nom?.trim());
      const hasEmptyLangue = langues.some(langue => !langue.nom?.trim());
      const hasEmptyDiplome = diplomes.some(diplome => !diplome.nom?.trim() || !diplome.domaine?.trim());
      const hasEmptyPrix = prix.some(pr => !pr.nom?.trim() || !pr.domaine?.trim());
      if (hasEmptyLoisir || hasEmptyLangue || hasEmptyDiplome || hasEmptyPrix) {
        return;
      }
      if (selectedLangues.length === 0 || selectedLoisirs.length === 0) {
        return;
      }
      // Mapping frontend fields to backend-required names
      const submitData: any = {
        motivation: formData.motivation,
        diplomes: diplomes,
        prix: prix,
        loisirs: selectedLoisirs.map((loisir, i) => ({ loisir_id: loisir, range_loisir: i + 1 })),
        langues: selectedLangues.map((langue, i) => ({ langue_id: langue, range_langue: i + 1 })),
        loisir_personalise: loisirs.map((loisir, i) => ({ nom: loisir.nom, range_loisir: i + 1 })),
        langue_personalise: langues.map((langue, i) => ({ nom: langue.nom, range_langue: i + 1 })),
        etudiant_id: data?.etudiant_id || idEtud
      };
      if (typeof onDataChange === 'function') onDataChange(submitData);
      if (typeof onNext === 'function') onNext();
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow" onSubmit={handleSubmit(onSubmit)}>
      <div className="space-y-8">
        <h5 className="text-xl font-semibold mb-2">Loisirs et intérêt</h5>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Sélectionner en ordre vos intérêts et loisirs (Clubs souhaités)</label>
          <select
            multiple
            value={selectedLoisirs}
            onChange={handleLoisirsChange}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {dbLoisirs.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          {isSubmitted && selectedLoisirs.length === 0 && (
            <span className="text-red-500 text-xs mt-1 block">Veuillez sélectionner au moins un loisir</span>
          )}
        </div>
        <div className="flex justify-between items-center mb-3">
          <label className="text-sm font-medium">Avez-vous d'autre intérêts ?</label>
          <button
            type="button"
            className="inline-flex items-center bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded transition-colors"
            onClick={handleAddLoisir}
          >Ajouter un intérêt</button>
        </div>
        {loisirs.map((loisir, index) => (
          <div key={index} className="flex items-center mb-2 gap-2">
            <div className="flex-grow">
              <label className="block text-sm font-medium mb-1">Nom d'intérêt</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={loisir.nom}
                onChange={(e) => handleLoisirChange(index, e.target.value)}
              />
              {isSubmitted && !loisir.nom && loisirs.length > 0 && (
                <span className="text-red-500 text-xs mt-1 block">Ce champ est obligatoire</span>
              )}
            </div>
            <button
              type="button"
              className="inline-flex items-center bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition-colors"
              onClick={() => handleRemoveLoisir(index)}
            >Supprimer</button>
          </div>
        ))}
        <h5 className="text-xl font-semibold mb-2">Langues</h5>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Sélectionner en ordre les langues que vous maîtrisés</label>
          <select
            multiple
            value={selectedLangues}
            onChange={handleLanguesChange}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {dbLangues.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          {isSubmitted && selectedLangues.length === 0 && (
            <span className="text-red-500 text-xs mt-1 block">Veuillez sélectionner au moins une langue</span>
          )}
        </div>
        <div className="flex justify-between items-center mb-3">
          <label className="text-sm font-medium">Maîtrisez-vouz d'autre langues ?</label>
          <button
            type="button"
            className="inline-flex items-center bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded transition-colors"
            onClick={handleAddLangue}
          >Ajouter une langue</button>
        </div>
        {langues.map((langue, index) => (
          <div key={index} className="flex items-center mb-2 gap-2">
            <div className="flex-grow">
              <label className="block text-sm font-medium mb-1">Nom du langue</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={langue.nom}
                onChange={(e) => handleLangueChange(index, e.target.value)}
              />
              {isSubmitted && !langue.nom && langues.length > 0 && (
                <span className="text-red-500 text-xs mt-1 block">Ce champ est obligatoire</span>
              )}
            </div>
            <button
              type="button"
              className="inline-flex items-center bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition-colors"
              onClick={() => handleRemoveLangue(index)}
            >Supprimer</button>
          </div>
        ))}
        <h5 className="text-xl font-semibold mb-2">Diplômes</h5>
        <div className="flex justify-between items-center mb-3">
          <label className="text-sm font-medium">Avez-vous des diplômes académiques ?</label>
          <button
            type="button"
            className="inline-flex items-center bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded transition-colors"
            onClick={handleAddDiplome}
          >Ajouter un diplôme</button>
        </div>
        {diplomes.map((diplome, index) => (
          <div key={index} className="flex items-center mb-2 gap-2">
            <div className="flex-grow">
              <label className="block text-sm font-medium mb-1">Nom du diplôme</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={diplome.nom}
                onChange={(e) => handleDiplomeChange(index, 'nom', e.target.value)}
              />
              {isSubmitted && !diplome.nom && diplomes.length > 0 && (
                <span className="text-red-500 text-xs mt-1 block">Ce champ est obligatoire</span>
              )}
            </div>
            <div className="flex-grow">
              <label className="block text-sm font-medium mb-1">Domaine</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={diplome.domaine}
                onChange={(e) => handleDiplomeChange(index, 'domaine', e.target.value)}
              />
              {isSubmitted && diplomes.length > 0 && diplomes[index].domaine === '' && (
                <span className="text-red-500 text-xs mt-1 block">Ce champ est obligatoire</span>
              )}
            </div>
            <button
              type="button"
              className="inline-flex items-center bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition-colors"
              onClick={() => handleRemoveDiplome(index)}
            >Supprimer</button>
          </div>
        ))}
        <h5 className="text-xl font-semibold mb-2">Prix</h5>
        <div className="flex justify-between items-center mb-3">
          <label className="text-sm font-medium">Avez-vous obtenus des prix ?</label>
          <button
            type="button"
            className="inline-flex items-center bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded transition-colors"
            onClick={handleAddPrix}
          >Ajouter un prix</button>
        </div>
        {prix.map((pr, index) => (
          <div key={index} className="flex items-center mb-2 gap-2">
            <div className="flex-grow">
              <label className="block text-sm font-medium mb-1">Nom du prix</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={pr.nom}
                onChange={(e) => handlePrixChange(index, 'nom', e.target.value)}
              />
              {isSubmitted && !pr.nom && prix.length > 0 && (
                <span className="text-red-500 text-xs mt-1 block">Ce champ est obligatoire</span>
              )}
            </div>
            <div className="flex-grow">
              <label className="block text-sm font-medium mb-1">Domaine</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={pr.domaine}
                onChange={(e) => handlePrixChange(index, 'domaine', e.target.value)}
              />
              {isSubmitted && !pr.domaine && prix.length > 0 && (
                <span className="text-red-500 text-xs mt-1 block">Ce champ est obligatoire</span>
              )}
            </div>
            <button
              type="button"
              className="inline-flex items-center bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition-colors"
              onClick={() => handleRemovePrix(index)}
            >Supprimer</button>
          </div>
        ))}
      </div>
      <div className="flex gap-4 mt-8 justify-end">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded font-semibold transition-colors"
          disabled={loading}
        >{loading ? 'Enregistrement...' : 'Next'}</button>
        <button
          type="button"
          className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded font-semibold transition-colors"
          onClick={onPrevious}
        >Previous</button>
      </div>
    </form>
  );
};

export default SupplementaryInfoStep;
