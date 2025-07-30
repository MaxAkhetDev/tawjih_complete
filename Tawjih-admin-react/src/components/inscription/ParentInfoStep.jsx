import React from 'react';

const ParentInfoStep = ({ formData, handleChange, errors }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Informations des Parents</h2>
      {/* Replicate fields from new-frontend-tawjih's ParentInfoStep.tsx */}
      <div className="mb-4">
        <label className="block text-gray-700">Nom du Père</label>
        <input
          type="text"
          name="pere_nom"
          value={formData.pere_nom || ''}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded"
        />
      </div>
      {/* Add other parent-related fields */}
    </div>
  );
};

export default ParentInfoStep;
