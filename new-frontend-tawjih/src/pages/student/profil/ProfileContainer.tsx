// @ts-nocheck
import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import StepperForm from '../../../components/ui/StepperForm.tsx';

// Profile step components (mock implementations)
const PersonalInfoStep = () => (
  <div className="bg-white p-6 rounded-lg border border-gray-200">
    <h3 className="text-lg font-semibold mb-4">Informations personnelles</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Prénom</label>
        <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="Ahmed" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
        <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="Bennani" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Date de naissance</label>
        <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-md" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">CIN</label>
        <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md" placeholder="AB123456" />
      </div>
    </div>
  </div>
);

const FamilyStep = () => (
  <div className="bg-white p-6 rounded-lg border border-gray-200">
    <h3 className="text-lg font-semibold mb-4">Informations familiales</h3>
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nom du père</label>
          <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Profession du père</label>
          <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md" />
        </div>
      </div>
    </div>
  </div>
);

const EducationStep = () => (
  <div className="bg-white p-6 rounded-lg border border-gray-200">
    <h3 className="text-lg font-semibold mb-4">Formation académique</h3>
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Série du baccalauréat</label>
        <select className="w-full px-3 py-2 border border-gray-300 rounded-md">
          <option>Sciences Mathématiques</option>
          <option>Sciences Physiques</option>
          <option>Sciences SVT</option>
        </select>
      </div>
    </div>
  </div>
);

const ProfileContainer = () => {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { title: 'Informations personnelles', description: 'Vos données de base' },
    { title: 'Famille', description: 'Informations familiales' },
    { title: 'Tuteur', description: 'Informations du tuteur légal' },
    { title: 'Baccalauréat', description: 'Informations sur votre bac' },
    { title: 'Notes', description: 'Relevé de notes' },
    { title: 'Certificats', description: 'Diplômes et certificats' },
    { title: 'Langues', description: 'Compétences linguistiques' },
    { title: 'Loisirs', description: 'Activités extrascolaires' },
    { title: 'Révision', description: 'Vérification finale' }
  ];

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return <PersonalInfoStep />;
      case 1:
        return <FamilyStep />;
      case 2:
        return <EducationStep />;
      default:
        return (
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="text-lg font-semibold mb-4">{steps[currentStep]?.title}</h3>
            <p className="text-gray-600">Contenu de l'étape {currentStep + 1}</p>
          </div>
        );
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Compléter votre profil
        </h1>
        <p className="text-gray-600">
          Complétez toutes les étapes pour finaliser votre profil étudiant
        </p>
      </div>

      <StepperForm
        steps={steps}
        currentStep={currentStep}
        onStepChange={setCurrentStep}
      >
        {renderStepContent()}
      </StepperForm>
    </div>
  );
};

export default ProfileContainer;