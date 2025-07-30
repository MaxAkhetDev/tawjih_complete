import React from 'react';

const SupplementaryInfoStep = ({ formData, handleChange, errors }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Informations Supplémentaires</h2>
      {/* Replicate fields from new-frontend-tawjih's SupplementaryInfoStep.tsx */}
      <div className="mb-4">
        <label className="block text-gray-700">Informations Complémentaires</label>
        <textarea
          name="supplementary_info"
          value={formData.supplementary_info || ''}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded"
        />
      </div>
    </div>
  );
};

export default SupplementaryInfoStep;
