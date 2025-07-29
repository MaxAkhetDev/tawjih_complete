import React from 'react';
import InscriptionForm from '../components/inscription/InscriptionForm';

const InscriptionPage: React.FC = () => {
  const handleComplete = () => {
    console.log('Inscription terminée avec succès !');
    // Ici on pourrait rediriger vers une page de confirmation
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Inscription étudiant
            </h1>
            <p className="text-gray-600">
              Complétez votre inscription en suivant les étapes ci-dessous
            </p>
          </div>
          
          <InscriptionForm onComplete={handleComplete} />
        </div>
      </div>
    </div>
  );
};

export default InscriptionPage;
