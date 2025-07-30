import React from 'react';

const PersonalInfoStep = ({ formData, handleChange, errors }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Informations Personnelles</h2>
      <div className="mb-4">
        <label className="block text-gray-700">Nom</label>
        <input
          type="text"
          name="nom"
          value={formData.nom || ''}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded"
        />
        {errors.nom && <p className="text-red-500 text-sm">{errors.nom}</p>}
      </div>
      <div className="mb-4">
        <label className="block text-gray-700">Prénom</label>
        <input
          type="text"
          name="prenom"
          value={formData.prenom || ''}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded"
        />
        {errors.prenom && <p className="text-red-500 text-sm">{errors.prenom}</p>}
      </div>
      {/* Add other fields from new-frontend-tawjih's PersonalInfoStep.tsx */}
    </div>
  );
};

export default PersonalInfoStep;
