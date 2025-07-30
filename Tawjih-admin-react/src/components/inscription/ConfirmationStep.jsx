import React from 'react';

const ConfirmationStep = ({ formData, handlePrevious, handleSubmit }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Confirmation</h2>
      {/* Display a summary of the entered data from formData */}
      <p>Veuillez vérifier les informations avant de soumettre.</p>
      
      <div className="flex justify-between mt-6">
        <button onClick={handlePrevious} className="px-4 py-2 bg-gray-300 rounded">Précédent</button>
        <button onClick={handleSubmit} className="px-4 py-2 bg-blue-500 text-white rounded">Soumettre</button>
      </div>
    </div>
  );
};

export default ConfirmationStep;
