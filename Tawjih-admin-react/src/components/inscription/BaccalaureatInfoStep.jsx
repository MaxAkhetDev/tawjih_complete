import React from 'react';

const BaccalaureatInfoStep = ({ formData, handleChange, errors }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Informations du Baccalauréat</h2>
      {/* Replicate the fields from new-frontend-tawjih's BaccalaureatInfoStep.tsx here */}
      <div className="mb-4">
        <label className="block text-gray-700">Série du Bac</label>
        <input
          type="text"
          name="bac_serie"
          value={formData.bac_serie || ''}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded"
        />
        {errors.bac_serie && <p className="text-red-500 text-sm">{errors.bac_serie}</p>}
      </div>
      <div className="mb-4">
        <label className="block text-gray-700">Moyenne du Bac</label>
        <input
          type="number"
          name="bac_moyenne"
          value={formData.bac_moyenne || ''}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded"
        />
        {errors.bac_moyenne && <p className="text-red-500 text-sm">{errors.bac_moyenne}</p>}
      </div>
      {/* Add other fields as needed */}
    </div>
  );
};

export default BaccalaureatInfoStep;
